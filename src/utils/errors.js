exports.showErrorValidation = (err) => {
    const error = {};

    for (let i = 0; i < err.details.body.length; i++) {
        const details = err.details.body[i];
        error[details.context.key] = details.message.replace(/['"]/g, "");
    }

    return error;
}