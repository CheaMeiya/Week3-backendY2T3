const validateQuery = (req, res, next) => {

    const { minCredits, maxCredits } = req.query;

    // Check if credits are numbers
    if (
        (minCredits && isNaN(minCredits)) ||
        (maxCredits && isNaN(maxCredits))
    ) {
        return res.status(400).json({
            message: "Credits must be valid integers"
        });
    }

    // Check invalid range
    if (
        minCredits &&
        maxCredits &&
        Number(minCredits) > Number(maxCredits)
    ) {
        return res.status(400).json({
            message: "minCredits cannot be greater than maxCredits"
        });
    }

    next();
};

export default validateQuery;