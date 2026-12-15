import Lightbox from '~/lightbox/lightbox';
import './exhibit.css';
import { Link } from 'react-router';

export default function Exhibit (props: any) {
    const hash = props.hash;
    const metadata = props.metadata;
    const collections = metadata.collections;
    let materialLink = '';

    let items = [];
    if (props.type === 'piece') {
        materialLink = 'portfolio';
        items = metadata.pieces;
    }
    if (props.type === 'book') {
        materialLink = 'books';
        items = metadata.books;
    }

    if (!items)
        return;

    const item = items.find((i: any) => i.hash === hash);

    if (!item)
        return;

    // Description
    const description = item.description ?
        <div className='exhibit-description'>{item.description}</div> :
        null;

    // Collections
    let collectionsDiv = null;
    if (item.collections?.length > 0) {
        const collectionItems: any[] = [];
        item.collections.forEach((ck: number) => {
            const c = collections.find((c: any) => c.id === ck);

            const dateSection = c.initial_date && c.end_date ?
                <div className='exhibit-collection-date'>
                    <span>{c.initial_date} - {c.end_date}</span>
                </div>
                :
                null;

            collectionItems.push(<div className='exhibit-collection'>
                <div className='exhibit-collection-header'>{c.title}</div>
                {dateSection}
                <div className='exhibit-collection-location'>{c.location}</div>
            </div>);
        });

        collectionsDiv = <div className='exhibit-collections'>
            <span className='content-header'>COLLECTIONS</span>
            <span className='content-underline'></span>
            {collectionItems}
        </div>;
    }

    // Media
    const parsedMedia: String[] = [];
    const mediaItems: any[] = [];
    console.log(item.media)
    metadata.media.forEach((m: any) => {
        if (item.media.includes(m.id)) {
            parsedMedia.push(m);
            mediaItems.push(<li><Link to={`/${materialLink}?media=${m.id}`}>{m.title}</Link></li>);
        }
    })
    const mediaDiv = <ul className='materials-list'>{mediaItems}</ul>;

    // Related imgs
    let relatedContent: any = null;
    const relatedItems: any[] = [];
    items.forEach((i: any) => {
        if (i.active && item.children.includes(i.id)) {
            relatedItems.push(<li className='related-img'>
                <Lightbox
                    item={i}
                    type={props.type}
                    media={parsedMedia}
                    useSmall={true}
                    noDescription={true}
                />
            </li>);
        }
    });
    if (relatedItems.length > 0) {
        relatedContent = <ul className='exhibit-related-imgs'>{relatedItems}</ul>
    }

    let date = '';
    if (item.start_date)
        date += item.start_date;
    if (item.start_date && item.end_date)
        date += ' - ';
    if (item.end_date)
        date += item.end_date;

    return (
        <div id="exhibit">
            <div className='exhibit-title'>
                <h1>{item.title}</h1>
                <span>{date}</span>
            </div>
            <div className='exhibit-wrap'>
                <div className='exhibit-imgs'>
                    <div className='exhibit-lightbox'>
                        <Lightbox
                            item={item}
                            type={props.type}
                            media={parsedMedia}
                            noDescription={true}
                        />
                    </div>
                    {relatedContent}
                </div>
                <div className='exhibit-content'>
                    {description}
                    {collectionsDiv}
                    <div className='exhibit-materials'>
                        <span className='content-header'>MATERIALS</span>
                        <span className="content-underline"></span>
                        {mediaDiv}
                    </div>
                </div>
            </div>
            
        </div>
    )
}