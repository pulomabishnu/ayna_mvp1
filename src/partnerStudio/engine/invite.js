/* Text helpers for inviting brand people to Partner Studio. Pure, so it can be tested. */

/** The message the team sends a new brand person. Kept plain so it can be edited before sending. */
export function inviteText(brand, email, link) {
  return `Hi,\n\nYou're invited to ${brand} on ayna Brand Studio. See how shoppers find your products on ayna and what to fix first.\n\nOpen ${link} and sign in with ${email}: Continue with Google, or create a password with this email.\n\nQuestions? Just reply to this email.`;
}
