export function authorizeModification(req, res, next) {
  const { id, role } = req.user;
  const isParent = role === "parent";
  const isOwnList = role === "child" && String(req.params.userId) === String(id);

  if (!isParent && !isOwnList) {
    return res.status(403).json({ error: "Access denied" });
  }

  next();
}
