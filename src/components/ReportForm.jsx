import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import { categoryService } from "../appwrite/category";
import reportService from "../appwrite/report";

export default function ReportForm() {

  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [categories, setCategories] = useState([]);

  const user = useSelector((state) => state.auth.userData);

  const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: "",
      detail: "",
      category: "",
      type: "",
      amount: ""
    }
  });



  // Get report for editing
  const getReport = async (id) => {

    try {

      const response = await reportService.getReport(id);

      if (response) {

        setReport(response);
        console.log(response)
        reset({
          title: response.title,
          detail: response.detail,
          category: response.category,
          type: response.type,
          amount: response.amount
        });
      

      }  else{
          navigate("/dashboard")
        }

    } catch (error) {

      console.log(error);

    }

  };



  useEffect(() => {

    if (id) {
      getReport(id);
    }

  }, [id]);




  // Fetch categories

  const fetchCategories = async () => {

    try {

      const response = await categoryService.getCategories(user.$id);

      if(response){
        setCategories(response.documents);
      }


    } catch(error){

      toast.error(error.message);

    }

  };



  useEffect(()=>{

    if(user?.$id){
      fetchCategories();
    }

  },[user]);






  // Submit form

  const onSubmit = async(data)=>{

    try{

      let response; 
      console.log(data)

      if(report){

        response = await reportService.updateReport(
          report.$id,
          data
        );


      }else{


        response = await reportService.createReport({
          ...data,
          userId:user.$id
        });


      }



      if(response){

        toast.success(
          report
          ? "Report updated successfully"
          : "Report created successfully"
        );


        navigate("/dashboard");

      }



    }catch(error){

      console.log(error);
      toast.error(error.message);

    }

  };





  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">


        <h1 className="text-3xl font-bold mb-6">

          {report ? "Update Transaction" : "Create Transaction"}

        </h1>




        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >



          {/* Title */}

          <div>

            <label className="block mb-2 font-medium">
              Title
            </label>


            <input
              type="text"
              placeholder="Enter title"
              {...register("title",{
                required:"Title is required"
              })}
              className="w-full border rounded-xl px-4 py-3"
            />


            {
              errors.title &&
              <p className="text-red-500">
                {errors.title.message}
              </p>
            }

          </div>





          {/* Detail */}

          <div>

            <label className="block mb-2 font-medium">
              Detail
            </label>


            <textarea
              rows="4"
              placeholder="Enter description"
              {...register("detail",{
                required:"Detail is required"
              })}
              className="w-full border rounded-xl px-4 py-3"
            />


            {
              errors.detail &&
              <p className="text-red-500">
                {errors.detail.message}
              </p>
            }


          </div>






          {/* Category */}

          <div>

            <label className="block mb-2 font-medium">
              Category
            </label>


            <select

              {...register("category",{
                required:"Category is required"
              })}

              className="w-full border rounded-xl px-4 py-3"

            >

              <option value="">
                Select Category
              </option>


              {
                categories.map((category)=>(

                  <option
                    key={category.$id}
                    value={category.name}
                  >
                    {category.name}
                  </option>

                ))
              }


            </select>


            <Link
              to="/create-category"
              className="text-blue-700 underline text-sm"
            >
              Create category
            </Link>


            {
              errors.category &&
              <p className="text-red-500">
                {errors.category.message}
              </p>
            }


          </div>






          {/* Type */}

          <div>


            <label className="block mb-2 font-medium">
              Type
            </label>


            <div className="flex gap-5">


              <label className="flex gap-2 items-center">


                <input

                  type="radio"

                  value="CREDIT"

                  {...register("type",{
                    required:"Type is required"
                  })}

                />


                <span className="text-green-600 font-semibold">
                  Credit
                </span>


              </label>





              <label className="flex gap-2 items-center">


                <input

                  type="radio"

                  value="DEBIT"

                  {...register("type",{
                    required:"Type is required"
                  })}

                />


                <span className="text-red-600 font-semibold">
                  Debit
                </span>


              </label>



            </div>


            {
              errors.type &&
              <p className="text-red-500">
                {errors.type.message}
              </p>
            }


          </div>







          {/* Amount */}


          <div>


            <label className="block mb-2 font-medium">
              Amount
            </label>


            <input

              type="number"

              placeholder="Enter amount"

              {...register("amount",{
                required:"Amount is required"
              })}

              className="w-full border rounded-xl px-4 py-3"

            />


            {
              errors.amount &&
              <p className="text-red-500">
                {errors.amount.message}
              </p>
            }


          </div>






          <button

            type="submit"

            className="
              w-full
              bg-emerald-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "

          >

            {id ? "Update Transaction" : "Create Transaction"}

          </button>



        </form>




        <Link
          to="/dashboard"
          className="block text-center mt-4 underline"
        >
          Go to dashboard
        </Link>



      </div>


    </div>

  );

}
