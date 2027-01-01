import About from "@/components/home/About";
import Career from "@/components/home/Career";
import Hero from "@/components/home/Hero";
import MoreWork from "@/components/home/MoreWork";
import Products from "@/components/home/Products";
import Roles from "@/components/home/Roles";
import Page from "@/components/Page";
import Skills from "@/components/Skills";
import WriteToMe from "@/components/WriteToMe";
import Director from "@/stage/Director";

export default function HomePage() {
    return (
        <Page>
            <Hero />
            <Products />
            <Roles />
            <MoreWork />
            <Career />
            <Skills />
            <About />
            <WriteToMe />
            <Director />
        </Page>
    );
}
