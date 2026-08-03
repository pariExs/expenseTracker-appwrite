import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { categoryService } from "../appwrite/category";
export default function CreateCategory() {
  let user=useSelector((state)=>state.auth.userData)
  let navigate=useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();


  const onSubmit = async(data) => {
    try {
        let category=await categoryService.createCategory(
            {name:data.category_name,
            userId:user?.$id}
        )
        
           if(category){
                toast.success("cateogory created succesfully")
               navigate("/create-report")
           }
    } catch (error) {
        toast.error(error.message)
    }
  };


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Create Category
        </h1>


        <form 
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >


          {/* Title */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Category Name
            </label>

            <input
              type="text"
              placeholder="Enter Category Name"
              {...register("category_name",{
                required:"category name  is required"
              })}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-400"
            />

            {
              errors.category_name &&
              <p className="text-red-500 text-sm mt-1">
                {errors.cateogory_name.message}
              </p>
            }

          </div>




          {/* Button */}
          <button
            type="submit"
            className="
            w-full
            bg-emerald-600
            text-white
            py-3
            rounded-xl
            font-semibold
            hover:bg-emerald-700
            transition
            "
          >
            Create Category
          </button>



        </form>


      </div>


    </div>
  );
}
