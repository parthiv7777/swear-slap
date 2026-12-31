// Whole words only, so "class", "Scunthorpe" and "cocktail" are safe.
// Add or remove words here.
const SWEARS =
  /\b(?:(?:mother)?f+u+c+k+(?:s|ed|er|ers|ing|in|up)?|wtf|stfu|(?:bull|horse|dip)?sh+i+t+(?:s|ty|ting|head|show)?|bitch(?:es|y|ing)?|bastards?|ass(?:hole|holes|hat)?|dumbass|jackass|(?:god)?damn(?:ed|it)?|crap(?:py)?|dick(?:s|head|heads)?|piss(?:ed)?|cunts?|bollocks|wank(?:er|ers)?)\b/i

export const hasSwear = (text: string): boolean => SWEARS.test(text)
