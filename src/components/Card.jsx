import { Bookmark } from 'lucide-react'
import '../Styles/Card.css'

const Card = (props) => {
  return (
    <div className='card'>
        <div className='top'>
            <img src={props.job.companyLogo} alt="" />
            <button>Save <Bookmark size={16} /></button>
        </div>
        <div className='center'>
            <h3>{props.job.companyName} <span>{props.job.postTime}</span></h3>
            <h2>{props.job.post}</h2>
            <div>
                <p>{props.job.tag1}</p>
                <p>{props.job.tag2}</p>
            </div>
        </div>
        <div className='bottom'>
            <div>
                <h5>{props.job.pay}</h5>
                <p>{props.job.location}</p>
            </div>
            <button>Apply now</button>
        </div>
    </div>
  )
}

export default Card 