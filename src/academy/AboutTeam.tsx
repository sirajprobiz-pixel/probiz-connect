import { TeamLanyardRail, type LanyardMember } from "../components/ui/team-lanyard-rail";
import siraj from "../assets/team/siraj.png";
import abdulRahuman from "../assets/team/abdul-rahuman.png";
import rajendiran from "../assets/team/rajendiran-m.png";
import deepanRaj from "../assets/team/deepan-raj.png";
import sanjay from "../assets/team/sanjay.png";
import subash from "../assets/team/subash.png";

const team: LanyardMember[] = [
  { id: "siraj", name: "Siraj", role: "Director & CEO", image: siraj, tone: 1 },
  { id: "abdul-rahuman", name: "Abdul Rahuman", role: "Product Marketing Manager & Developer", image: abdulRahuman, tone: 2 },
  { id: "rajendiran-m", name: "Rajendiran M", role: "Cloud DevOps Engineer", image: rajendiran, tone: 3 },
  { id: "deepan", name: "Deepan Raj", role: "Software Developer", image: deepanRaj, tone: 4 },
  { id: "sanjay", name: "Sanjay", role: "Application Developer", image: sanjay, tone: 5 },
  { id: "subash", name: "Subash", role: "Project Manager", image: subash, tone: 2 },
];

export function AboutTeam() {
  return <div className="probiz-team">
    <TeamLanyardRail items={team} eyebrow="The people behind Probiz" heading="One team. Every connection."
      caption="Meet the people building a more connected business."
      aria-label="Meet our six team members" />
    <p className="probiz-team-help">Drag to explore · Click a badge to turn it over · Use arrow keys to meet the team</p>
    <div className="probiz-team-roster" aria-label="Team directory">{team.map(member => <div key={member.id}><h3>{member.name}</h3><p>{member.role}</p></div>)}</div>
  </div>;
}
