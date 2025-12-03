const slugify=require("slugify") 
const categoryModel=require("../models/categoryModel")
const createCategoryController=async (req,res)=>
{
    try{
        const {name}=req.body
        if(!name)
        {
            res.status(401).send({
                Error:"Name is required"
            })
        }
        const existingCategory=await categoryModel.findOne({name})
        if(existingCategory)
        {
            res.status(200).send({
                success:true,
                message:"Category already exists"
            })
        }
        const category=await new categoryModel({name,slug:slugify(name)}).save()
        res.status(201).send({
            success:true,
            message:"New category created successfully",
            category
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            error
        })
    }
}

const updateCategoryController=async (req,res)=>{
    try{
        const {name}=req.body
        const {id}=req.params
        const category=await categoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},{new:true})
        res.status(200).send({
            success:true,
            message:"Category updated successfully",
            category
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while updating new category",
            error
        })
    }
}

const getAllCategoriesController=async (req,res)=>{
    try
    {
        let categories=await categoryModel.find({})
        res.status(200).send({
            success:true,
            message:"Got all categories successfully",
            categories
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all categories",
            error
        })
    }
}

const getSingleCategoryController=async (req,res)=>{
    try
    {
        let category=await categoryModel.findOne(req.params)
        res.status(200).send({
            success:true,
            message:"Got single category successfully",
            category
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all categories",
            error
        })
    }
}

const deleteCategoryController=async (req,res)=>{
    try{
        let {id}=req.params
        let category=await categoryModel.findByIdAndDelete(id)
        res.status(200).send({
            success:true,
            message:"category deleted successfully",
            category
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while deleting category",
            error
        })
    }
}

module.exports={createCategoryController,updateCategoryController,getAllCategoriesController,getSingleCategoryController,deleteCategoryController}