const User = require('../models/user.model');

exports.prepareProductFilterByQuery = (req, res, next) => {
  const { targetAudience, category, subcategory, minPrice, maxPrice, search } = req.query;

  let filter = {};

  if (targetAudience) filter.targetAudience = targetAudience;
  if (category) filter.category = category;
  if (subcategory) filter.subcategory = subcategory;

if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
  }
 if (search) {
  filter.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];
}
  console.log(filter)
  req.filter = filter;
  next();
};
exports.prepareProductFilterByParams = (req, res, next) => {
  const { targetAudience, category, subcategory } = req.params;
  const { minPrice, maxPrice, search } = req.query;

  let filter = {};

  if (targetAudience) filter.targetAudience = targetAudience;
  if (category) filter.category = category;
  if (subcategory) filter.subcategory = subcategory;

if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
  }
 if (search) {
  filter.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];
}


  req.filter = filter;
  next();
};

exports.prepareActiveProductsFilter = (req, res, next) => {
    req.filter = { isActive: true, isDeleted: false };
    next();
};


exports.prepareOrderAdminFilter = async (req, res, next) => {
  const { status, userEmail, userPhone, userName, orderNumber, fromDate, toDate, governorate, city, district } = req.query;

  const filter = {};

  if (status) {
    filter["statusHistory"] = {
      $elemMatch: { status: status, isActive: true }
    };
  }


  if (userEmail || userPhone || userName) {
    try {
      const userQuery = {};
      if (userEmail) userQuery.email = userEmail;
      if (userPhone) userQuery.phone = userPhone;
      if (userName) {
        userQuery.$or = [
          { firstName: new RegExp(userName, 'i') },
          { lastName: new RegExp(userName, 'i') },
          {
            $expr: {
              $regexMatch: {
                input: { $concat: ["$firstName", " ", "$lastName"] },
                regex: userName,
                options: "i"
              }
            }
          }
        ];
      }

      const user = await User.findOne(userQuery).select("_id");
      if (user) filter.user = user._id;
      else filter.user = null;
    } catch (err) {
      return res.status(400).json({ message: "Invalid user filter", error: err.message });
    }
  }

  if (orderNumber) filter.orderNumber = orderNumber;


  if (fromDate || toDate) {
    filter.createdAt = {};
    if (fromDate) filter.createdAt.$gte = new Date(fromDate);
    if (toDate) filter.createdAt.$lte = new Date(toDate);
  }


  if (governorate) filter["address.governorate"] = governorate;
  if (city) filter["address.city"] = city;
  if (district) filter["address.district"] = district;

  req.filter = filter;
  next();
};


exports.prepareOrderUserFilter = async (req, res, next) => {
  const user = req.user._id;
  const { status, fromDate, toDate, orderNumber } = req.query;

  let filter = { user: user };


  if (status) {
    filter["statusHistory"] = {
      $elemMatch: { status: status, isActive: true }
    };
  }

  if (orderNumber) filter.orderNumber = orderNumber;


  if (fromDate || toDate) {
    filter.createdAt = {};
    if (fromDate) filter.createdAt.$gte = new Date(fromDate);
    if (toDate) filter.createdAt.$lte = new Date(toDate);
  }
  req.filter = filter;
  next();
};


exports.prepareContactAdminFilter = async (req, res, next) => {
  const { email, name, category, isRead, isReplied, fromDate, toDate, isUser } = req.query;

  const filter = {};
  if (isUser === 'true') {
    filter.user = { $ne: null }; 
  } else if (isUser === 'false') {
    filter.user = null; 
  }

  if (email) {
    filter.email = email.toLowerCase();
  }

  if (name) {
    filter.name = { $regex: new RegExp(name, 'i') };
  }

  if (category) filter.category = category;

  if (isRead !== undefined) filter.isRead = isRead === 'true';

  if (isReplied !== undefined) filter.isReplied = isReplied === 'true';

  if (fromDate || toDate) {
    filter.createdAt = {};
    if (fromDate) filter.createdAt.$gte = new Date(fromDate);
    if (toDate) filter.createdAt.$lte = new Date(toDate);
  }

  req.filter = filter;
  next();
};
exports.prepareContactUserFilter = async (req, res, next) => {
  const { category, isReplied, fromDate, toDate } = req.query;

  const filter = {};
  
  if (category) filter.category = category;


  if (isReplied !== undefined) filter.isReplied = isReplied === 'true';

  if (fromDate || toDate) {
    filter.createdAt = {};
    if (fromDate) filter.createdAt.$gte = new Date(fromDate);
    if (toDate) filter.createdAt.$lte = new Date(toDate);
  }

  req.filter = filter;
  next();
};

