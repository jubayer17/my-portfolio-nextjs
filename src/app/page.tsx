import Masthead from "@/components/home/Masthead";
import Profile from "@/components/home/Profile";
import Career from "@/components/home/Career";
import Work from "@/components/home/Work";
import Capabilities from "@/components/home/Capabilities";
import Proof from "@/components/home/Proof";
import Contact from "@/components/home/Contact";

/**
 * The page is a single argument, read top to bottom:
 *   who this is → how he works → where he has worked → what he has built →
 *   what he can do → why it is credible → how to reach him.
 *
 * Only Work is a client component; everything else is server-rendered, so
 * the JavaScript the page ships is the header, the theme, and one hover
 * interaction.
 */
export default function HomePage() {
    return (
        <main id="content">
            <Masthead />
            <Profile />
            <Career />
            <Work />
            <Capabilities />
            <Proof />
            <Contact />
        </main>
    );
}
