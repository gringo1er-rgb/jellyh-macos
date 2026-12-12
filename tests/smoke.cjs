const assert = require('node:assert/strict');
const { _electron } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { resolve } = require('node:path');
const http = require('node:http');
const os = require('node:os');
const fs = require('node:fs/promises');

(async () => {
    const root = await fs.mkdtemp(`${os.tmpdir()}/jellyh-mac-test-`);
    const lan = Object.values(os.networkInterfaces()).flat().find(x => x && x.family === 'IPv4' && !x.internal)?.address || '127.0.0.1';
    const userId = 'c0d3d5ac52914241b3eeacf46e38e262';
    const serverId = '95e2633f1fa7491883ef3811271bf357';
    const item = { Id:'3295a2c3dd65402384d78f7c28bcbd01', Type:'Movie', MediaType:'Video', ServerId:serverId, Name:'Film de validation', Overview:'Résumé de validation.', ImageTags:{Primary:'poster'}, BackdropImageTags:['hero'], UserData:{PlaybackPositionTicks:0,Played:false}, People:[
        { Name:'Ada Actrice', Id:'person-1', ItemId:'person-1', PrimaryImageTag:'face', Role:'L’héroïne', Type:'Actor' },
        { Name:'Ben SansPhoto', Id:'person-2', Role:'Le vilain', Type:'Actor' }
    ] };
    const library = {Id:'lib-test', Name:'Films de test', CollectionType:'movies', Type:'CollectionFolder', ServerId:serverId};
    const tvLibrary = {Id:'lib-tv', Name:'Séries de test', CollectionType:'tvshows', Type:'CollectionFolder', ServerId:serverId};
    const fixtures = new Map([
        [item.Id,item],
        ['series-test',{...item,Id:'series-test',Type:'Series',Name:'Série de test'}],
        ['season-test',{...item,Id:'season-test',Type:'Season',Name:'Saison de test',SeriesId:'series-test',SeriesName:'Série de test',IndexNumber:1}],
        ['episode-test',{...item,Id:'episode-test',Type:'Episode',Name:'Épisode de test',SeriesId:'series-test',SeriesName:'Série de test',ParentIndexNumber:1,IndexNumber:1}]
    ]);
    let newFilm = null;
    let forbidScan = false;
    const scans = [];
    const user = { Id:userId, Name:'Test JellyH', ServerId:serverId, Policy:{IsAdministrator:false}, Configuration:{GroupedFolders:[],LatestItemsExcludes:[],MyMediaExcludes:[]} };
    let logins = 0;
    const requests = [];
    const serverInfo = { Id:serverId, ServerName:'JellyH Test', ProductName:'Jellyfin Server', Version:'12.4.0', StartupWizardCompleted:true };
    const api = http.createServer((req, res) => {
        const url = new URL(req.url, 'http://fixture.invalid');
        const p = url.pathname.toLowerCase();
        requests.push([req.method,p,url.searchParams.get('SortBy')||url.searchParams.get('sortBy')||'']);
        res.setHeader('Access-Control-Allow-Origin','*');
        res.setHeader('Access-Control-Allow-Methods','GET,POST,DELETE,OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || '*');
        if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
        if (p.includes('/images/')) {
            res.writeHead(200, {'Content-Type':'image/png'});
            return res.end(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR2QAAAAASUVORK5CYII=', 'base64'));
        }
        let data = {};
        if (p.endsWith('/system/info') || p.endsWith('/system/info/public')) data = serverInfo;
        else if (p.endsWith('/users/public')) data = [];
        else if (p.endsWith('/users/authenticatebyname')) { logins++; data = {User:user,AccessToken:'FIXTURE_ONLY',ServerId:serverId,SessionInfo:{Id:'fixture'}}; }
        else if (p.endsWith('/users/me') || p.endsWith(`/users/${userId}`)) data = user;
        else if (p.endsWith('/items/latest')) data = newFilm ? [item,newFilm] : [item];
        else if (p.endsWith('/views') || p.endsWith('/userviews')) data = {Items:[library,tvLibrary],TotalRecordCount:2};
        else if (p.endsWith(`/items/${library.Id}`)) data = library;
        else if (p.endsWith(`/items/${tvLibrary.Id}`)) data = tvLibrary;
        else if (/\/items\/[^/]+$/.test(p) && fixtures.has(p.split('/').at(-1))) data = fixtures.get(p.split('/').at(-1));
        else if (req.method==='POST' && p.endsWith('/refresh')) {
            scans.push({path:p, metadata:url.searchParams.get('metadataRefreshMode'), images:url.searchParams.get('imageRefreshMode'), recursive:url.searchParams.get('Recursive')});
            if (forbidScan) { res.writeHead(403); return res.end(); }
            if (p.endsWith('/library/refresh')) newFilm = {...item, Id:'new-film', Name:'Film détecté après analyse'};
            else if (p.endsWith(`/items/${library.Id}/refresh`)) newFilm.Name = 'Film modifié dans la médiathèque';
            else if (fixtures.has(p.split('/').at(-2))) fixtures.get(p.split('/').at(-2)).Overview = 'Résumé réindexé par le serveur.';
            else { res.writeHead(404); return res.end(); }
            res.writeHead(204); return res.end();
        }
        else if (p.endsWith(`/playeditems/${item.Id}`)) { item.UserData.Played = req.method === 'POST'; data = item; }
        else if (p.endsWith('/thememedia')) data = { ThemeSongsResult:{OwnerId:item.Id,Items:[]},ThemeVideosResult:{OwnerId:item.Id,Items:[]},SoundtrackSongsResult:{OwnerId:item.Id,Items:[]} };
        else if (p.endsWith('/items') && url.searchParams.get('parentId')===library.Id) data = {Items:newFilm ? [item,newFilm] : [item],TotalRecordCount:newFilm ? 2 : 1};
        else if (p.endsWith('/items') && url.searchParams.get('parentId')===tvLibrary.Id) data = {Items:[fixtures.get('series-test')],TotalRecordCount:1};
        else if (p.endsWith('/shows/nextup') || p.endsWith('/useritems/resume') || p.endsWith('/items') || p.endsWith('/similar') || p.endsWith('/collections')) data = {Items:[],TotalRecordCount:0};
        else if (p.includes('displaypreferences')) data = {Id:'usersettings',CustomPrefs:{}};
        res.writeHead(200, {'Content-Type':'application/json'});
        res.end(JSON.stringify(data));
    });
    await new Promise((ok, fail) => { api.once('error', fail); api.listen(0,lan,ok); });
    const base = `http://${lan}:${api.address().port}`;
    let electron;
    try {
        const shell = resolve(process.env.JELLYH_APP || `${__dirname}/../app`);
        electron = await _electron.launch({ executablePath:process.env.ELECTRON, args:[shell,'--ozone-platform=headless','--no-sandbox',`--user-data-dir=${root}`], timeout:12000 });
        const page = await electron.firstWindow();
        page.setDefaultTimeout(7500);
        page.on('console',m => { if (m.type()==='error') console.log('console', m.text()); });
        page.on('pageerror', e => console.log('renderer',e.message));
        await page.waitForLoadState('domcontentloaded');
        const code = await page.evaluate(async url => (await fetch(url + '/System/Info/Public')).status, base);
        assert.equal(code,200,'Requête HTTP réelle vers un serveur du réseau local, avec CORS actif');
        assert.equal(await page.evaluate(() => typeof window.require), 'undefined');
        assert.ok(await page.evaluate(() => window.JellyHTvPreview === true && !window.tizen));
        await page.locator('a[href="#/addserver"]').click();
        const host = page.locator('#txtServerHost');
        await host.fill(base);
        await page.locator('form button[type=submit]').first().click();
        const name = page.locator('#txtManualName, input[autocomplete=username]').first();
        await name.fill('Test JellyH');
        await page.locator('#txtManualPassword, input[type=password]').first().fill('fixture');
        await page.locator('form:has(input[type=password]) button[type=submit]').first().click();
        await page.locator('.jhtv-home .jhtv-title').filter({hasText:item.Name}).waitFor();
        assert.ok(logins >= 1);
        const home = page.locator('.jhtv-home');
        const height = await home.evaluate(e => e.querySelector('.jhtv-hero').getBoundingClientRect().height/e.getBoundingClientRect().height);
        assert.ok(Math.abs(height - 0.35) < 0.01);
        await home.getByRole('button',{name:'Personnaliser l’accueil'}).click();
        await page.getByRole('button',{name:'Fond d’écran dynamique'}).click();
        await page.getByRole('button',{name:'Enregistrer'}).click();
        await page.locator('.jhtv-home-solid .jhtv-shelf').waitFor();
        const drag = async target => {
            const r = await target.boundingBox();
            const x = r.x + r.width / 2, y = r.y + r.height / 2;
            await page.mouse.move(x, y);
            await page.mouse.down();
            await page.mouse.move(x, y + 100, {steps:8});
            await page.mouse.up();
        };
        await drag(home.getByRole('button',{name:`Ouvrir : ${item.Name}`}).first());
        await home.getByRole('button',{name:'Ouvrir : Film détecté après analyse'}).first().waitFor({timeout:5000});
        assert.deepEqual(scans.map(x=>x.path), ['/library/refresh']);
        assert.match(page.url(), /#\/home$/);
        console.log('Electron : glisser à la souris sur une affiche actualise l’accueil sans ouvrir la fiche.');
        await home.getByRole('button',{name:`Ouvrir : ${item.Name}`}).first().click();
        await page.locator('.jhtv-details .jhtv-title').filter({hasText:item.Name}).waitFor();
        assert.ok(requests.some(([,path]) => path.endsWith(`/items/${item.Id}`)));
        const cast = page.locator('.jhtv-details .jhtv-cast');
        assert.equal(await cast.locator('.jhtv-actor').count(), 2);
        assert.ok(await cast.locator('.jhtv-actor').first().evaluate(n => !!n.querySelector('.jhtv-face img') && /Ada Actrice/.test(n.textContent) && /L’héroïne/.test(n.textContent)));
        assert.ok(await cast.getByText('Ben SansPhoto').evaluate(n => !!n.closest('.jhtv-actor').querySelector('.jhtv-face-initials')));
        const badge = page.locator('.jhtv-details .jhtv-playstate');
        assert.equal(await badge.innerText(), 'Non vu');
        await badge.click();
        await page.waitForFunction(() => document.querySelector('.jhtv-details .jhtv-playstate')?.textContent === 'Vu');
        assert.ok(requests.some(([m,path]) => m === 'POST' && path.endsWith(`/playeditems/${item.Id}`)));
        await page.waitForTimeout(450); // debounce anti double-déclenchement du badge
        await badge.click();
        await page.waitForFunction(() => document.querySelector('.jhtv-details .jhtv-playstate')?.textContent === 'Non vu');
        assert.ok(requests.some(([m,path]) => m === 'DELETE' && path.endsWith(`/playeditems/${item.Id}`)));
        await page.locator('.jhtv-details:visible .jhtv-back').click();
        await home.getByRole('button',{name:`Ouvrir : ${item.Name}`}).first().waitFor();
        await home.getByRole('button',{name:`Ouvrir : ${item.Name}`}).first().click();
        await page.locator('.jhtv-details:visible .jhtv-title').filter({hasText:item.Name}).waitFor();
        console.log('Electron : la flèche retour ramène à l’accueil puis rouvre la fiche.');
        const hero = await page.locator('.jhtv-details:visible .jhtv-hero').boundingBox();
        await page.mouse.move(hero.x+20, hero.y+20);
        // Pixel-mode wheel deltas as emitted when pulling down with two fingers at the top.
        for (let i=0; i<4; i++) await page.mouse.wheel(0,-24);
        await page.getByText('Résumé réindexé par le serveur.', {exact:true}).waitFor();
        assert.deepEqual(scans[1], {path:`/items/${item.Id}/refresh`,metadata:'Default',images:'Default',recursive:'false'});
        assert.match(page.url(), new RegExp(`#\\/details\\?id=${item.Id}`));
        await page.locator('.jhtv-details:visible .jhtv-menu').getByText(library.Name,{exact:true}).click();
        const grid = page.locator('.jhtv-library:visible .jhtv-gridwrap');
        await grid.getByText('Film détecté après analyse',{exact:true}).waitFor();
        assert.ok(await page.locator('.jhtv-library:visible .jhtv-back').count(),'flèche retour présente dans la médiathèque');
        const gridBox = await grid.boundingBox();
        await page.mouse.move(gridBox.x+30, gridBox.y+35);
        await page.mouse.wheel(160,-96);
        await page.waitForTimeout(300);
        assert.equal(scans.length,2,'un geste horizontal ne doit pas déclencher de scan');
        await drag(grid.getByText(item.Name,{exact:true}).first());
        await grid.getByText('Film modifié dans la médiathèque',{exact:true}).waitFor();
        assert.deepEqual(scans[2], {path:`/items/${library.Id}/refresh`,metadata:'Default',images:'Default',recursive:'true'});
        assert.match(page.url(), /#\/movies\?/);
        await page.locator('.jhtv-library:visible .jhtv-sort').click();
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Date d’ajout'}).click();
        await page.locator('.jhtv-library:visible .jhtv-sort').filter({hasText:'Date d’ajout'}).waitFor();
        await page.reload();
        await page.locator('.jhtv-library:visible .jhtv-sort').filter({hasText:'Date d’ajout'}).waitFor();
        console.log('Electron : le tri de la médiathèque survit au rechargement.');
        await page.locator('.jhtv-library:visible .jhtv-sort').click();
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Date de sortie'}).first().waitFor();
        assert.equal(await page.locator('.jhtv-sortpanel button').filter({hasText:'Sortie du dernier épisode'}).count(),0,'option séries dans les films');
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Fermer'}).click();
        await page.locator('.jhtv-menu:visible').getByText('Séries de test',{exact:true}).click();
        await page.locator('.jhtv-library:visible .jhtv-title').filter({hasText:'Série de test'}).waitFor();
        await page.locator('.jhtv-library:visible .jhtv-sort').click();
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Sortie du dernier épisode'}).first().waitFor();
        assert.equal(await page.locator('.jhtv-sortpanel button').filter({hasText:'Date de sortie'}).count(),0,'option films dans les séries');
        assert.ok(await page.locator('.jhtv-sortpanel button').filter({hasText:'Date d’ajout du dernier épisode'}).count(),'option date d’ajout du dernier épisode absente');
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Date d’ajout du dernier épisode'}).click();
        await page.locator('.jhtv-library:visible .jhtv-sort').filter({hasText:'Date d’ajout du dernier épisode'}).waitFor();
        assert.ok(requests.some(([m,path,sb]) => m==='GET' && path.endsWith('/items') && sb==='DateLastContentAdded,SortName'),'le serveur reçoit SortBy=DateLastContentAdded,SortName');
        await page.locator('.jhtv-library:visible .jhtv-sort').click();
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Sortie du dernier épisode'}).first().waitFor();
        await page.locator('.jhtv-sortpanel button').filter({hasText:'Sortie du dernier épisode'}).click();
        await page.locator('.jhtv-library:visible .jhtv-sort').filter({hasText:'Sortie du dernier épisode'}).waitFor();
        console.log('Electron : tris par type — « Date de sortie » (films), « Sortie du dernier épisode » (séries).');
        const detail = page.locator('.jhtv-details:visible');
        for (const [id, recursive] of [['series-test','true'],['season-test','true'],['episode-test','false']]) {
            await page.evaluate(id=>{ location.hash = `/details?id=${id}`; },id);
            await detail.getByText('Résumé de validation.',{exact:true}).waitFor();
            await drag(detail.getByText('Résumé de validation.',{exact:true}));
            await detail.getByText('Résumé réindexé par le serveur.',{exact:true}).waitFor();
            assert.deepEqual(scans.at(-1),{path:`/items/${id}/refresh`,metadata:'Default',images:'Default',recursive});
        }
        assert.equal(scans.length,6,'un seul scan par geste');
        forbidScan = true;
        fixtures.get('episode-test').Overview = 'Résumé relu sans autorisation de scan.';
        await drag(detail.getByText('Résumé réindexé par le serveur.',{exact:true}));
        await detail.getByText('Résumé relu sans autorisation de scan.',{exact:true}).waitFor();
        await page.locator('.jhtv-desktop-refresh').filter({hasText:'Analyse non autorisée pour ce compte.'}).waitFor();
        assert.equal(scans.length,7);
        console.log('Electron : série et saison récursives, épisode seul ; le refus serveur ne bloque pas le rechargement.');
        console.log('Electron : geste trackpad simulé sur fiche, scan ciblé dans une médiathèque et geste horizontal ignoré.');
        console.log('Electron : distribution (photos, initiales) et bascule lu/non lu vers le serveur vérifiés.');
        console.log('Electron : connexion manuelle LAN, accueil compact, fond désactivable et fiche vérifiés.');
    } catch (e) {
        if (electron) { const p = await electron.firstWindow(); console.error(p.url(), (await p.locator('body').innerText()).slice(0,800)); }
        console.error(requests.slice(-30));
        throw e;
    } finally {
        if (electron) await electron.close();
        api.closeAllConnections();
        await new Promise(r=>api.close(r));
        await fs.rm(root,{recursive:true,force:true});
    }
})().catch(err => { console.error(err); process.exitCode = 1; });
