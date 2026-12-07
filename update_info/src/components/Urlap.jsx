import { useState } from 'react';
export default function Urlap() {
    const [formData, setFormData] = useState({
        firstnam: '',
        lastname: '',
        sport: 'basketball',
        gender: 'notsure',
        state: 'kansas',
        age: true,
        car: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }
    
    return(
    <div className="form-container">
        <div className="label">First name:</div>
        <div><input type="text" name="firstname" onChange={handleChange}/></div>

        <div className="label">Last name:</div>
        <div><input type="text" name="lastname" onChange={handleChange}/></div>

        <div className="label">Favorite sport:</div>
        <div>
            <select name="sport" onChange={handleChange}>
                <option value="basketball">basketball</option>
                <option value="football">football</option>
                <option value="soccer">soccer</option>
                <option value="tennis">tennis</option>
            </select>
        </div>

        <div className="label">Gender:</div>
        <div className="options-group">
            <label><input type="radio" name="gender" value="male" onChange={handleChange}/> male</label>
            <label><input type="radio" name="gender" value="female" onChange={handleChange}/> female</label>
            <label><input type="radio" name="gender" value="notsure" onChange={handleChange}/> not sure</label>
        </div>

        <div className="label">State resident:</div>
        <div>
            <select name="state" onChange={handleChange}>
                <option value="kansas">Kansas</option>
                <option value="texas">Texas</option>
                <option value="california">California</option>
                <option value="newyork">New York</option>
            </select>
        </div>

        <div></div>
        <div className="options-group">
            <label><input type="checkbox" name="age" value="21+"onChange={handleChange}/> 21 or older</label>
        </div>

        <div className="label">Car models owned:</div>
        <div className="options-group">
            <label><input type="checkbox" name="car" value="ford" onChange={handleChange}/> Ford</label>
            <label><input type="checkbox" name="car" value="chrysler" onChange={handleChange}/> Chrysler</label>
            <label><input type="checkbox" name="car" value="toyota" onChange={handleChange}/> Toyota</label>
            <label><input type="checkbox" name="car" value="nissan" onChange={handleChange}/> Nissan</label>
        </div>

        <div className="button-row">
            <button type="submit" onClick={handleSubmit}>Save Changes</button>
        </div>
    </div>
    )
}