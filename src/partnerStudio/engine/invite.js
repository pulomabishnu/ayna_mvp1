/* Text helpers for inviting brand people to Partner Studio. Pure, so it can be tested. */

/** The message the team sends a new brand person. Kept plain so it can be edited before sending. */
export function inviteText(brand, email, link) {
  return `Hi,\n\nYou now have access to ${brand} on ayna Partner Studio. It shows how shoppers find and click through to your products on ayna, how you compare with similar products, and what to update.\n\nOpen ${link} and sign in with ${email} (Google or an email link). You’ll see ${brand} only.\n\nQuestions? Just reply to this email.`;
}
