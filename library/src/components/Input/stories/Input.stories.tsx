import InputField from "../Input"

export default {
    title: "Input Field",
    component: InputField,
}


export const Default = {
    args: {
        placeholder: "Enter your email address",
        type: "email",
        varient: 'primary',
        icon: 'email'
    }
}

export const Error = {
    args: {
        placeholder: "Password Invalid",
        type: "password",
        varient: 'error',
        icon: 'error'
    }
}

export const Loading = {
    args: {
        placeholder: "Loading...",
        type: "email",
        varient: 'primary',
        icon: 'loading',
        isEditable: true
    }
}