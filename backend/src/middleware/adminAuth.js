const adminAuth = (req, res, next) => {
  if (req.user.tipo_usuario !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Acesso negado. Apenas administradores podem acessar este recurso.'
    });
  }
  next();
};

module.exports = adminAuth;