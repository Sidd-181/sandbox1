import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react'

// Clerk's OAuth (Google) flow redirects back to this route to complete the
// session handshake. Required by signIn/signUp.authenticateWithRedirect()
// in SignIn.jsx / SignUp.jsx — without this route, Google auth would
// redirect to a 404 instead of finishing sign-in.
function SsoCallback() {
  return <AuthenticateWithRedirectCallback />
}

export default SsoCallback
