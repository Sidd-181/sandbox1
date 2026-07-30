// req.dbUser is populated by middleware/clerkAuth.js's requireAuthWithUser.
export async function getCurrentUser(req, res) {
  res.json({ user: req.dbUser })
}
