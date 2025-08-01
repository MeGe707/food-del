import userModel from "../models/userModel.js";

export const addToCart = async (req, res) => {
    try {
        let userData = await userModel.findOne({_id:req.body.userId});
        let cartData = await userData.cartData;
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        }
        else {
            cartData[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(req.body.userId, {cartData: cartData});
        res.json({success:true, message: "Item added to cart successfully", cartData: cartData});
    } catch (error) {
        console.log(error);
        res.json({success:false, message: "An error occurred while adding item to cart"});
    }
}


export const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.body.userId);
        let cartData = userData.cartData;
        if (cartData[req.body.itemId]>0) {
            cartData[req.body.itemId] -= 1;
        }   
        await userModel.findByIdAndUpdate(req.body.userId, {cartData: cartData});
        res.json({success:true, message: "Item removed from cart successfully", cartData: cartData});

    } catch (error) {
        console.log(error);
        res.json({success:false, message: "An error occurred while removing item from cart"});
        
    }
}


export const getCart = async (req, res) => {
    try {
        let userData = await userModel.findOne({_id:req.body.userId});
        let cartData = await userData.cartData;
        res.json({success:true, message: "Cart data fetched successfully", cartData});

    } catch (error) {
        console.log(error);
        res.json({success:false, message: "An error occurred while fetching cart data"});
    }
}