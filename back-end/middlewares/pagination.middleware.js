module.exports = (Model,populateOptions = null) => async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) ;
    const skip = (page - 1) * limit;
    const sortby = req.query.sortby || 'createdAt';
    const order = req.query.order === 'desc' ? -1 : 1;
    const filter = req.filter || {};

    let query = Model.find(filter).sort({ [sortby]: order }).skip(skip).limit(limit);

    if (populateOptions) {
        query = query.populate(populateOptions);
    }

    const [result, total] = await Promise.all([
        query,
        Model.countDocuments(filter)
    ]);


    res.paginatedResult = {
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        totalResult: total,
        result
    }
    next();

}
