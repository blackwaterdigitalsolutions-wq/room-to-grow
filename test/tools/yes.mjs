// Says yes to the question a large amount of money asks first (#533). Does nothing when no question came up, so a test can call it after any button that spends.
export const yes = async p => { const b = p.locator('#dlg[open] [data-a=sure], #dlg[open] [data-a=bidok], #dlg[open] [data-a=evok]').first(); if (await b.count()) await b.click(); };
