const User = require('../models/user.model');
const { signInToken } = require('../controllers/login.controller')

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.status(200).json({ message: 'User data retrieved successfully', data: user });

    } catch (err) {
        res.status(500).json({ message: `Failed to retrieve data`, error: err.message });

    }

}
exports.createUser = (role) => {
    return async (req, res) => {
        try {
            const { firstName, lastName, email, password } = req.body;
            console.log(req.body);
            const user = await User.create({ firstName, lastName, email, password,  role });
            res.status(201).json({
                message: `User created successfully`,
                data: await user.select('-password'),
                token: signInToken(user)
            });
        } catch (err) {
             if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
                return res.status(400).json({ message: 'Email already exists' });
            }
            res.status(500).json({ message: `Failed to create ${role}`, error: err.message });

        }

    }
}

exports.updateUserName = async (req, res) => {
    try {
        const { firstName, lastName } = req.body;
        const user = await User.findById(req.user._id).select('-password')
;
        user.firstName = firstName;
        user.lastName = lastName;
        await user.save();
        res.status(200).json({ message: `Username updated successfully`, data: user });

    } catch (err) {
        res.status(500).json({ message: `Failed to update username`, error: err.message });

    }

}

exports.addNewPhone = async (req, res) => {
    try {
    const {number} = req.body;
    const user = await User.findById(req.user._id).select('-password');
        console.log(number);
    user.phones.push({number});

        await user.save();
        res.status(200).json({ message: `Phone added successfully`, data: user });

    } catch (err) {
        res.status(500).json({ message: `Failed to add Phone`, error: err.message });

    }

}
exports.addNewAddress = async (req, res) => {
    try {
        const { street, buildingNumber, flatNumber, city, governorate, district, postalCode } = req.body;
        const user = await User.findById(req.user._id).select('-password');
        const addressItem = {};
        addressItem.street = street;
        addressItem.buildingNumber = buildingNumber;
        addressItem.flatNumber = flatNumber;
        addressItem.city = city;
        addressItem.governorate = governorate;
        addressItem.district = district;
        addressItem.postalCode = postalCode;
        user.addresses.push(addressItem);
        await user.save();
        res.status(200).json({ message: `Address added successfully`,data:user });

    } catch (err) {
        res.status(500).json({ message: `Failed to update Address`, error: err.message });

    }
}
exports.updateUserPhones = async (req, res) => {
    try {
        const phoneId = req.params.phoneId;
    const { newPhone } = req.body;
    const user = await User.findById(req.user._id).select('-password');
    console.log(user);
    const phoneItem = user.phones.id(phoneId);
    if (!phoneItem) 
   return res.status(404).json({ message: "Phone not found" });


    phoneItem.number = newPhone;
        await user.save();
        res.status(200).json({ message: `Phone updated successfully` ,data:user});

    } catch (err) {
        res.status(500).json({ message: `Failed to update Phone`, error: err.message });

    }

}
exports.updateUserAddresses = async (req, res) => {
    try {
    const addressId = req.params.addressId;
    const { street, buildingNumber, flatNumber, city, governorate, district, postalCode } = req.body;
    const user = await User.findById(req.user._id).select('-password');
    const addressItem = user.addresses.id(addressId);
    if (!addressItem) 
   return res.status(404).json({ message: "Address not found" });

    addressItem.street = street;
    addressItem.buildingNumber = buildingNumber;
    addressItem.flatNumber = flatNumber;
    addressItem.city = city;
    addressItem.governorate = governorate;
    addressItem.district = district;
    addressItem.postalCode = postalCode;
        await user.save();
        res.status(200).json({ message: `Address updated successfully`,data:user });

    } catch (err) {
        res.status(500).json({ message: `Failed to update Address`, error: err.message });

    }
}

exports.deleteUserPhone = async (req, res) => {
    try {
    const phoneId = req.params.phoneId;
    const user = await User.findById(req.user._id);
        await user.phones.id(phoneId).deleteOne();
        await user.save();
        res.status(200).json({ message: 'Phone is deleted successfully',data:user });
    } catch (err) {
        res.status(500).json({ message: 'Failed to remove phone', error: err.message });
    }

}
exports.deleteUserAddress = async (req, res) => {
    try {
    const addressId = req.params.addressId;
    const user = await User.findById(req.user._id);
        await user.addresses.id(addressId).deleteOne();
        await user.save();
        res.status(200).json({ message: 'Address is deleted successfully' ,data:user});
    } catch (err) {
        res.status(500).json({ message: 'Failed to remove address', error: err.message });
    }
}
exports.updateUserPassword = async (req, res) => {
    try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);

    if (! await user.correctPassword(oldPassword))
        return res.status(403).json({ message: 'Uncorrect password' });
        user.password = newPassword;
        await user.save();
        res.status(200).json({ message: `Password updated` });

    } catch (err) {
        res.status(500).json({ message: `Failed to update password`, error: err.message });

    }

}