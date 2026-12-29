function requireSeaVisitor(req, res, next) {
  // createUser loads the account for the current session.
  if (res.locals.user) return next();
  return res.redirect("/logreg");
}

module.exports = requireSeaVisitor;
