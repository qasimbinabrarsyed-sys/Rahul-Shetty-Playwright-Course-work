export class matchedcard
{
    constructor()
    {
    }

    async matchClick(matchedCard)
    {
        await matchedCard.locator("[data-testid='book-now-btn']").click()
    }
}