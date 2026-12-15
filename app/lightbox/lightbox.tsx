import { useState } from 'react';
import { Link } from 'react-router';
import Modal from '@mui/material/Modal';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import './lightbox.css';

export default function Lightbox(props: any) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(true);

  const handleLoadStart = () => {
    setLoaded(false);
  };

  const handleLoaded = () => {
    setLoaded(true);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const item = props.item;

  let detailsLink, compressedSrc, uncompressedSrc, thumbnailSrc;

  const type = props.type ?? 'piece';

  detailsLink = '';
  compressedSrc = uncompressedSrc = 'https://d239vh0ohrdra5.cloudfront.net/';
  
  if (type === 'piece') {
    detailsLink = '/portfolio';
    compressedSrc += 'hashed_';
    uncompressedSrc += 'hashed_';
    thumbnailSrc = `url(https://d239vh0ohrdra5.cloudfront.net/thumbnails/pieces/${item.hash}.jpg)`;
  }
  if (type === 'book') {
    detailsLink = '/books';
    compressedSrc += 'books/';
    uncompressedSrc += 'books/';
  }
  if (type === 'sketch') {
    detailsLink = '/sketches'
    compressedSrc += 'sketches/';
    uncompressedSrc += 'sketches/';
  }
  detailsLink += `/${item.hash}`;
  compressedSrc += `compressed/${item.hash}.webp`;
  uncompressedSrc += `uncompressed/${item.hash}.jpg`;

  const srcSet = `${compressedSrc}, ${uncompressedSrc}`;
  const imgSet = `url(${compressedSrc}), url(${uncompressedSrc})`;

  const ratio = item.image_width / item.image_height;

  const sizedDiv = <div
    className='gallery-img'
    style={{
      aspectRatio: ratio,
      backgroundColor: item.image_color ?? ''
    }}
  >
    <div className='thumbnail-mask' style={{backgroundImage: thumbnailSrc ?? ''}}></div>
    <div className='loading-mask'></div>
    <img
      onLoadStart={handleLoadStart}
      onLoad={handleLoaded}
      onError={(e) => console.log(e)}
      onClick={handleOpen}
      srcSet={srcSet}
      aria-label={item.title}
      alt={item.title}
      style={{opacity: loaded ? 1 : 0}}
    />
  </div>;

  const clickable = props.useSmall ?
    <div 
      onClick={handleOpen}
      className='img-sm'
      title={item.title}
      aria-label={item.title}
      style={{"backgroundImage": imgSet}}
    ></div> :
    sizedDiv;
    
  const title = props.useSmall ?
    null :
    <div className='gallery-img-title'>{item.title}</div>;

  const mediaArr: string[] = [];
  props.media.forEach((m: any) => mediaArr.push(m?.title));

  let date = '';
  if (item.start_date)
    date += item.start_date;
  if (item.start_date && item.end_date)
    date += ' - ';
  if (item.end_date)
    date += item.end_date;

  const description = props.noDescription ?
    null :
    <div className='img-description'>
      <Link to={detailsLink}>
        <h2 className="img-title">{item.title}</h2>
        <h2 className='img-media'>{mediaArr.join(', ')}</h2>
        <h2 className='img-date'>{date}</h2>
        {props.type !== 'sketch' && <h2 className='view-page' style={{marginTop: '5px', marginBottom: '5px'}}>View more</h2>}
      </Link>
    </div>

  return (
    <div className='gallery-img-wrap'>
      {clickable}
      {title}
      <div className='lightbox-wrapper'>
        <Modal
            className='lightbox'
            open={open}
            onClose={handleClose}
            closeAfterTransition
        >
          <div className="img-lightbox">
            <TransformWrapper doubleClick={{mode: 'reset'}}>
              <TransformComponent>
                <img srcSet={srcSet} className='zoomable' alt={item.title}/>
              </TransformComponent>
            </TransformWrapper>
            {description}
          </div>
        </Modal>
      </div>
    </div>
  );
}
