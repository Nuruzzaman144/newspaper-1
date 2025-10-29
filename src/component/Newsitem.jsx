import React, { Component } from 'react'

export class Newsitem extends Component {

    
  render() {
     let {title,description,imageUrl ,newsUrl ,author,date,source}= this.props;
    return (
      <div className='my-3'>
          <div className="card">
            <span className="position-absolute top-0 translate-middle  bg-danger  badge rounded-pill" style={
              {
                 left:'90%',
                 top:'50%',
                zIndex:'1'
              }
            }>{source}
    
  </span>
          <img src={ imageUrl == null ? "https://image.cnbcfm.com/api/v1/image/108201070-1758254993442-gettyimages-2154149172-dd1_8364_gepi8bk2.jpeg?v=1758255011&w=1920&h=1080" :imageUrl} className="card-img-top" alt="..."/>
            <div className="card-body">
            <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
               <p className='card-tet'><small className='text-muted'>by {author ? author: "unknown"} on {new Date(date).toLocaleString()}<small class="text-muted"></small>
               </small></p>
            <a  rel='no-reffere' href={newsUrl} target='_blank' className="btn btn-sm btn-success">Read More</a>
           
            </div>
            </div>
           </div>
    )
  }
}

export default Newsitem
