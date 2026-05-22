import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card } from 'sd-ui-library';
import type { noteProps } from '../../../util/types';
import { mockData } from '../../../util/constant';
import useGetLocalStorageValue from '../../../util/hooks/useGetLocalStorageValue';

import styles from '../Note.module.scss'
import { removeNoteFromLocalStorage } from '../../../util/helper';

const View = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: number }>();

    const [noteData, setNoteData] = useState<noteProps | null>(null);

    const {localStorageValue} = useGetLocalStorageValue();

    useEffect(() => {
        console.log(localStorageValue)
        const getData = () => {
            const note = localStorageValue && localStorageValue.find((item) => item.id === Number(id));
            setNoteData(note || null);
        };
        
        if(localStorageValue) {
            getData();
        }
    }, [id, localStorageValue]);

    if (!noteData) {
        return <div>Note not found...</div>;
    }

    const goBackHandler = () => {
        navigate('/')
    }

    const deleteHandler = (id: number) => {
        removeNoteFromLocalStorage(id);
        goBackHandler();
    }
    return (
        <div className={styles.viewContainer}>
            <Card 
                label={noteData.title}
                description={noteData.description}
                tags={noteData.tags} 
                onClick={() => console.log("Clicked note:", id)}
            />
            <div className={styles.gapV2}>
                <Button label='Delete' varient='primary' onClick={() => deleteHandler(id)}/>
                <Button label='Back' varient='secondary' onClick={goBackHandler}/>
            </div>
        </div>
    );
};

export default View;