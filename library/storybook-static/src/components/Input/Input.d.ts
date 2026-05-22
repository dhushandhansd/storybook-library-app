declare const InputField: ({ placeholder, type, value, varient, icon, isEditable, onChange }: InputProps) => import("react/jsx-runtime").JSX.Element;
interface InputProps {
    placeholder: string;
    type: 'text' | 'email' | 'password';
    value: string;
    varient: 'primary' | 'error' | 'secondary';
    icon: 'email' | 'error' | 'loading';
    isEditable: false | true;
    onChange: () => void;
}
export default InputField;
