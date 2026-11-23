import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':390,'height':844},color_scheme='dark')
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/french-a1/index.html');await pg.wait_for_timeout(900)
        await pg.click('#goToday');await pg.wait_for_timeout(400)
        await pg.click('#dCards');await pg.wait_for_timeout(2500)
        await pg.evaluate("document.querySelectorAll('.hintchip').forEach(x=>x.remove())")
        box=await pg.locator(".card:not(.pre) .front .big").first.bounding_box();await pg.mouse.click(box["x"]+box["width"]/2,box["y"]+box["height"]/2);await pg.wait_for_timeout(700)
        await pg.screenshot(path='/tmp/z5.png');print(errs)
        await b.close()
asyncio.run(main())
