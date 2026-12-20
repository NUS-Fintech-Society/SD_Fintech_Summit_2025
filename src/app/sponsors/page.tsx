import React from 'react';
import SponsorSection from '../../components/sponsors/SponsorSection';
import { Sponsor } from '../../components/sponsors/SponsorList';

const Sponsors = () => {
    const platinumSponsors = [
        { name: "Ripple", imgSrc: "/sponsors/RippleTrimmed.png", link: "https://ripple.com" },
        { name: "Tiger Brokers", imgSrc: "/sponsors/TigerBrokers.png", link: "https://www.tigerbrokers.com.sg" },
    ];
    // Add the gold sponsors here once confirmed: the section shows up by itself.
    const goldSponsors: Sponsor[] = [];
    const silverSponsors = [
        { name: "Squarepoint", imgSrc: "/sponsors/Squarepoint.png", link: "https://www.squarepoint-capital.com" },
    ];
    const communitySponsors: Sponsor[] = [
        { name: "Helicap", imgSrc: "/sponsors/Helicap.png", link: "https://www.helicap.com" },
        { name: "Open Government Products", imgSrc: "/sponsors/OpenGovernmentProducts.png", link: "https://www.open.gov.sg" },
        { name: "021Lab", imgSrc: "/sponsors/021Lab.png", link: "https://021lab.xyz" },
        { name: "Team1", imgSrc: "/sponsors/Team1.png", link: "https://www.team1.network" },
        { name: "Aspire", imgSrc: "/sponsors/Aspire.png", link: "https://aspireapp.com" },
        { name: "GIG DAO", imgSrc: "/sponsors/Gigdao.png", link: "https://www.gigdao.io" },
        { name: "eFinancialCareers", imgSrc: "/sponsors/eFinancialCareers.png", link: "https://www.efinancialcareers.sg" },
        { name: "SeeGrowth", imgSrc: "/sponsors/Seegrowth.png", link: "https://www.seegrowth.org/" },
    ];

    return (
        <div className="p-8 bg-custom-background min-h-screen">
            <h1 className="text-2xl text-center text-white font-bold mb-8">
                <div className="[text-shadow:_4px_3px_0px_#000000] text-5xl mb-4">
                    OUR SPONSORS
                </div>
            </h1>
            <div className="flex flex-col lg:flex-row gap-10 justify-center">
                <div className="flex-grow order-1 lg:order-1">
                    <SponsorSection title="Platinum" sponsors={platinumSponsors} />
                </div>
                {goldSponsors.length > 0 && (
                    <div className="flex-grow order-2 lg:order-2">
                        <SponsorSection title="Gold" sponsors={goldSponsors} />
                    </div>
                )}
                <div className="flex-grow order-3 lg:order-3">
                    <SponsorSection title="Silver" sponsors={silverSponsors} />
                </div>
                <div className="flex-grow order-4 lg:order-4">
                    <SponsorSection title="Community Sponsors" sponsors={communitySponsors} />
                </div>
            </div>
        </div>
    );
};

export default Sponsors;
