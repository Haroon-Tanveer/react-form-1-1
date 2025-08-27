import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();


    async function onSubmit (data){
      await new Promise((resolve) => setTimeout(resolve, 5000));
      console.log("data is submitted", data)
    }


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>First Name</label>
          <input {...register("firstName", {pattern: /^[A-Za-z]+$/i })}
          
          />
        </div>

        <div>
          <label>Middle Name</label>
          <input {...register("middleName")} />
        </div>
        <div>
          <label>Last Name</label>
          <input
          className={errors.LastName? 'error-msg' : ""} {...register("LastName",  { 
            required: true, 
            maxLength:{value: 14 , message:"Max value under 14"} ,
            minLength: {value:4, message: "Min value is 4"} })} />
            {errors.LastName && <p className="error-msg">{errors.LastName.message}</p>}
        </div>
        <br />
        <input type="submit" disabled={isSubmitting}
        value={isSubmitting ? 'Submitting' : 'Submit'}
        />
      </form>
    </>
  );
}

export default App;
