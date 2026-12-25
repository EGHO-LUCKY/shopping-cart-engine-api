const verificationEmail = (name, verificationUrl, token) => {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Hello, ${name}!</h2>
            <p>Thank you for registering.</p>
            <p>Please click the link or copy the token below to verify your email:</p>
            <p>Link <a href=${verificationUrl}>${verificationUrl}</a>

            <p>This link expires in 15 minutes.</p>
        </div>
    `;
};

module.exports = verificationEmail;