interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const ohide: CohortMember = {
  name: "Ohide Andrew",
  location: "Kalobeyei, Turkana County, Kenya",
  goals: [
    "Become a Full Stack Software Engineer",
    "Build useful technology solutions for my community",
    "Improve my programming skills"
  ],
  githubUrl: "https://github.com/YOUR-GITHUB-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(ohide));
