const productModel=require("../models/productModel")
const slugify=require("slugify")
const fs=require("fs")
const createProductController=async (req,res)=>{
    try{
        const {name,description,price,quantity,category}=req.fields
        const {photo}=req.files
        switch(true)
        {
            case !name:
                return res.status(404).send({Error:"Name is required"})
            case !description:
                return res.status(404).send({Error:"Description is required"})
            case !price:
                return res.status(404).send({Error:"Price is required"})
            case !quantity:
                return res.status(404).send({Error:"Quantity is required"})
            case !category:
                return res.status(404).send({Error:"Category is required"})
            case !photo || photo.size>1000000:
                return res.status(404).send({Error:"Photo is required and it should be less than 1Mb"})
        }
        const product=new productModel({...req.fields,slug:slugify(name)})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"Product created successfully",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating product"
        })
    }
}

const getAllProductsController=async (req,res)=>{
    try{
        let products=await productModel.find({}).select("-photo").sort({createdAt:-1}).populate("category")
        res.status(200).send({
            success:true,
            message:"Got All Products",
            products
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all products"
        })
    }
}

const getSingleProductController=async (req,res)=>{
    try{
        let product=await productModel.findOne({slug:req.params.slug}).select("-photo").populate("category")
        res.status(200).send({
            success:true,
            message:"Got Single Product",
            product
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting single product"
        })
    }
}

const getProductPhotoController=async (req,res)=>{
    try{
        const product=await productModel.findById(req.params.pid).select("photo")
        if(product.photo.data)
        {
            res.set("Content-Type",product.photo.contentType)
            return res.status(200).send(product.photo.data)
        }
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting product photo"
        })
    }
}

const deleteProductController=async (req,res)=>{
    try
    {
        await productModel.findByIdAndDelete(req.params.pid).select("-photo")
        res.status(200).send({
            success:true,
            message:"Product deleted successfully"
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while deleting product"
        })
    }
}

const updateProductController=async (req,res)=>{
    try{
        const {name,description,price,quantity,category}=req.fields
        const {photo}=req.files
        switch(true)
        {
            case !name:
                return res.status(404).send({Error:"Name is required"})
            case !description:
                return res.status(404).send({Error:"Description is required"})
            case !price:
                return res.status(404).send({Error:"Price is required"})
            case !quantity:
                return res.status(404).send({Error:"Quantity is required"})
            case !category:
                return res.status(404).send({Error:"Category is required"})
            case !photo || photo.size>1000000:
                return res.status(404).send({Error:"Photo is required and it should be less than 1Mb"})
        }
        const product=await productModel.findByIdAndUpdate(req.params.pid,{...req.fields,slug:slugify(name)},{new:true})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"Product updated successfully",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while updating product"
        })
    }
}

const filterProductController=async (req,res)=>{
    try{
        const {checked}=req.body
        let args={}
        if(checked.length>0)
            args.category=checked
        const products=await productModel.find(args)
        res.status(200).send({
            success:true,
            message:"Got Products by matched category",
            products
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while filtering product"
        })
    }
}

const searchProductController=async (req,res)=>{
    try{
        const result=await productModel.find({
            $or:[
                {name:{$regex:req.params.key}},
                {description:{$regex:req.params.key}}
            ]
        }).select("-photo")
        res.json(result)
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while searching product"
        })
    }
}

module.exports={createProductController,getAllProductsController,getSingleProductController,getProductPhotoController,deleteProductController,updateProductController,filterProductController,searchProductController}