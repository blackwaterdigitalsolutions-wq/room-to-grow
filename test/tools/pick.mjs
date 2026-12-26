// Picks a city the way a player does: open the map from the button with this id, then tap the city
export const pick = async (p, id, c) => { await p.click(id); await p.locator('#atlas[open] .town').nth(+c).click(); await p.locator('#atlas:not([open])').waitFor({ state: 'attached' }); };
