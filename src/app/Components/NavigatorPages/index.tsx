import Link from "next/link";

const NavigatorPages = () => {
    type LinkType = {
        name: string,
        link: string
    }

    const enlaces: LinkType[] = [
        {
            name: "Casa",
            link: "/"
        },
        {
            name: "Personajes",
            link: "/Personajes"
        }
    ]

    return(
        <div>
            {enlaces.map((e)=>(
                <Link key={e.link} href={e.link}>
                    {e.name}
                </Link>
            ))}
        </div>
    )
}

export default NavigatorPages;