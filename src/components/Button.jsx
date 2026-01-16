
export function Button({ children, color = "green" }) {

    const colorStyles = {
        green: "bg-green-500 focus:ring-green-300 darak:focus:ring-green-800",
        red: "bg-red-500 focus:ring-red-300 darak:focus:ring-red-800",
        orange: "bg-orange-500 focus:ring-orange-300 darak:focus:ring-orange-800",

    };

    return (

        <button
            type="button"
            style={{ padding: '0.6rem 0.8rem' }}
            className={` ${colorStyles[color]} hover:shadow-xl transition-all duration-300 
                  hover:scale-105`}

        >{children}</button>
    )
}