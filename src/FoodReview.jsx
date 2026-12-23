import{ useState,useRef,useEffect }from "react";
import{ ToastContainer,toast }from "react-toastify";
import axios from "axios";

function FoodReview()
{
	const rName=useRef();
	const rFood=useRef();
	const rReview=useRef();

	const[name,setName]=useState("");
	const[food,setFood]=useState("");
	const[review,setReview]=useState("");
	const[info,setInfo]=useState([]);

	const hName=(event)=>{ setName(event.target.value); }
	const hFood=(event)=>{ setFood(event.target.value); }
	const hReview=(event)=>{ setReview(event.target.value); }

	const show=()=>{
		let url="https://fr-be-23dec26-v110.onrender.com/gr";
		axios.get(url)
		.then(res=>{
			setInfo(res.data);
		})
		.catch(err=>{
			toast.error("fetch issue "+err);
		});
	}

	useEffect( ()=>{
		show();
	},[]);

const save=(event)=>{
	event.preventDefault();

	if(name==="")
	{
		toast.error("please enter name");
		rName.current.focus();
		return;
	}
	if(food==="")
	{
		toast.error("please enter food details");
		rFood.current.focus();
		return;
	}
	if(review==="")
	{
		toast.error("please enter food review");
		rReview.current.focus();
		return;
	}

	let data={ name,food,review};
	let url="https://fr-be-23dec26-v110.onrender.com/sr";
	axios.post(url,data)
	.then(res=>{
		toast.success("thank u for the review");
		setName("");
		setFood("");
		setReview("");
		rName.current.focus();
		show();
	})
	.catch(err=>{
		toast.error("issue"+err)
	});
}
return(
<>
	<h1> Cafe Food Review</h1>
	<div className="fc">
		<ToastContainer/>
		<form onSubmit={ save }>
			<input type="text"
				placeholder="Enter Your Name"
				ref={ rName }
				onChange={ hName }
				value={ name }
			/>
			<br/><br/>
			<textarea
				placeholder="Enter Food Details"
				row={3}
				cols={30}
				ref={ rFood }
				onChange={ hFood }
				value={ food }
			></textarea>
			<br/><br/>
			<textarea
				placeholder="Enter Food Review"
				row={3}
				cols={30}
				ref={ rReview }
				onChange={ hReview }
				value={ review }
			></textarea>
			<br/><br/>
			<input type="submit"
				/>
		</form>
	</div>
	<br/>
	<table border={3}>
		<thead>
			<tr>
				<th>Name</th>
				<th>Food</th>
				<th>Review</th>
			</tr>
		</thead>
		<tbody>
				{info.map((s)=>(
					<tr>
						<td>{s.name}</td>
						<td>{s.food}</td>
						<td>{s.review}</td>
					</tr>
				))}
		</tbody>
	</table>
</>
);


}
export default FoodReview;





