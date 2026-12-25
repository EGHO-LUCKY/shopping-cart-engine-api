const passwordResetEmail = (name, passwordResetUrl, token) => {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Hello, ${name}!</h2>
            <p>Password reset request.</p>
            <p>Please click the link or copy the token below to reset your password:</p>
            <p>Link <a href=${passwordResetUrl}>${passwordResetUrl}</a>

            <p>This link expires in 15 minutes.</p>
        </div>
    `;
};

module.exports = passwordResetEmail;