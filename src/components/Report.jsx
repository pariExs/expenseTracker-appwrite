import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import reportService from "../appwrite/report";

export default function ReportDetails() {

  const { id } = useParams();

  const [report, setReport] = useState(null);
  const navigate = useNavigate();


  const getReport = async () => {

    try {

      const response = await reportService.getReport(id);

      if(response){
        setReport(response);
      }

    } catch(error){

      toast.error(error.message);

    }

  };


  useEffect(()=>{

    if(id){
      getReport();
    }

  },[id]);



  if(!report){
    navigate("/dashboard")
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">
          Loading...
        </p>
      </div>
    );

  }



  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">


        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">
            Report Details
          </h1>


          <span
            className={`
              px-4 py-2 rounded-full font-semibold
              ${
                report.type === "CREDIT"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
              }
            `}
          >
            {report.type}

          </span>


        </div>




        {/* Title */}

        <div className="mb-5">

          <p className="text-gray-500 text-sm">
            Title
          </p>

          <h2 className="text-xl font-semibold">
            {report.title}
          </h2>

        </div>





        {/* Amount */}

        <div className="mb-5">

          <p className="text-gray-500 text-sm">
            Amount
          </p>


          <p
            className={`
              text-3xl font-bold
              ${
                report.type === "CREDIT"
                ? "text-green-600"
                : "text-red-600"
              }
            `}
          >
            {report.type === "CREDIT" ? "+" : "-"}
            Rs. {report.amount}

          </p>


        </div>





        {/* Category */}

        <div className="mb-5">

          <p className="text-gray-500 text-sm">
            Category
          </p>

          <p className="font-medium text-lg">
            {report.category || "No category"}
          </p>

        </div>






        {/* Description */}

        <div className="mb-6">

          <p className="text-gray-500 text-sm">
            Description
          </p>


          <p className="bg-gray-100 rounded-xl p-4 mt-2">
            {report.detail}
          </p>


        </div>






        {/* Date */}

        <div className="mb-6">

          <p className="text-gray-500 text-sm">
            Created At
          </p>

          <p className="font-medium">
            {new Date(report.$createdAt).toLocaleDateString()}
          </p>

        </div>







        {/* Buttons */}

        <div className="flex gap-4">


          <Link
            to={`/edit-report/${report.$id}`}
            className="
              flex-1
              text-center
              bg-blue-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "
          >
            Edit
          </Link>



          <button

            onClick={()=>navigate("/dashboard")}

            className="
              flex-1
              bg-gray-200
              py-3
              rounded-xl
              font-semibold
            "
          >
            Back
          </button>



        </div>



      </div>


    </div>

  );
}
