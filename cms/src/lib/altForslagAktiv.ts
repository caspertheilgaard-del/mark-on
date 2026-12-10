/** Forslag til alt-tekst med Claude er slået til, når ANTHROPIC_API_KEY er sat. */
export const altForslagAktiv = () => Boolean(process.env.ANTHROPIC_API_KEY?.trim())
