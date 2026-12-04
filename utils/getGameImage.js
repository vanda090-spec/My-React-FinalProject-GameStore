export function getGameImage(gameName) {
    const imageName = gameName.toLowerCase().trim().replace(/\s+/g, "-")

    return `/GamesPic/${imageName}.jpg`
}