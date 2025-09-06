import { useContext } from "react"
import { SiteContext } from "./SiteContext"

const useSiteContext = () => {
const context = useContext(SiteContext)
if (!context) {
    throw new Error(" Error in context")
}
return context
}

export default useSiteContext