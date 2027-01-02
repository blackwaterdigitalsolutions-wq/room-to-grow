// Picks a city the way a player does: open the map from the button with this id, then tap the city
// the city picker, the streets, the pins, auto-play, the camera and the zoom wait behind one button (#859)
export const mapTools = async p => { if (!await p.locator('#app.tools').count()) await p.click('#tools'); };
export const pick = async (p, id, c) => { if (id === '#pickcity') await mapTools(p); await p.click(id); await p.locator('#atlas[open] .town').nth(+c).click(); await p.locator('#atlas:not([open])').waitFor({ state: 'attached' }); };
// The paper: its line over the buttons only shows in a quiet week, so go by way of Company, where it always is
export const paper = async p => { if (await p.locator('#news').isVisible()) return p.click('#news'); if (!await p.locator('#app.open[data-tab=goto]').count()) await p.click('#goto'); await p.click('#body .tile[data-k=news]'); };
