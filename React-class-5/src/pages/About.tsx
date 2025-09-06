import useSiteContext from "../context/ContextHook"

const About = () => {
    const {siteList} = useSiteContext()
    return (
        <p>
  We have {siteList.length} sites in our system.
</p>

    )
}
export default About