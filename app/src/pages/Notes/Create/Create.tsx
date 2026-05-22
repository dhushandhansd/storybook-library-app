import { Button, Input, MultSelect } from 'sd-ui-library';
import styles from '../Note.module.scss'
import { useCallback, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { setLocalStorageValue } from '../../../util/helper';
import { mockOptions } from '../../../util/constant';
import type { noteProps } from '../../../util/types';

const Create = () => {
    const navigate = useNavigate();
    const [field, setFields] = useState<noteProps>({id: Math.floor(Math.random() * 100), 'title': "", description: "", tags: [] });

    const titleHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setFields(prev => ({ ...prev, title: e.target.value }))
    }
    const descriptionHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setFields(prev => ({ ...prev, description: e.target.value }))
    }
    const createNewNoteHandler = () => {
        setLocalStorageValue(field);
        console.log(field);
        navigate('/')
    }
    const tagsHandler = useCallback((tags: string[]) => {
        setFields(prev => ({ ...prev, tags: tags }));
    }, []);
    return <div className={styles.noteContainer}>
        <p>Create Note</p>
        <div className={styles.fieldsContainer}>
            <Input placeholder='Title' type='text' value='' varient='primary' isEditable={false} onChange={titleHandler} />
            <Input placeholder='Description' type='text' value='' varient='secondary' isEditable={false} onChange={descriptionHandler} />
            <MultSelect options={mockOptions} placeholder='Add Tags' onChange={tagsHandler}/>
        </div>
        <Button label='Submit' varient='primary' onClick={createNewNoteHandler}/>
    </div>
}

export default Create;