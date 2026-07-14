// Placeholder team / customer photos. Swap the `img` numbers (or the whole
// URL) for real photography before shipping — pravatar.cc is used here only
// so the layout can be demoed without binary assets in the repo.
const pravatar = (id) => `https://i.pravatar.cc/300?img=${id}`;

export const heroAvatars = [
  { id: 1, img: pravatar(12), size: "sm", top: "10%", left: "1%" },
  { id: 2, img: pravatar(13), size: "sm", top: "3%", left: "13%" },
  { id: 3, img: pravatar(14), size: "lg", top: "0%", left: "25%" },
  { id: 4, img: pravatar(15), size: "md", top: "24%", left: "34%" },
  { id: 5, img: pravatar(16), size: "lg", top: "4%", left: "46%" },
  { id: 6, img: pravatar(17), size: "md", top: "22%", left: "57%" },
  { id: 7, img: pravatar(18), size: "lg", top: "0%", left: "68%" },
  { id: 8, img: pravatar(19), size: "lg", top: "16%", left: "80%" },
];

export const testimonialAvatars = [
  { id: 1, img: pravatar(32), size: "sm", top: "2%", left: "2%" },
  { id: 2, img: pravatar(33), size: "sm", top: "34%", left: "-4%" },
  { id: 3, img: pravatar(34), size: "lg", top: "58%", left: "6%" },
  { id: 4, img: pravatar(35), size: "sm", top: "0%", left: "88%" },
  { id: 5, img: pravatar(36), size: "md", top: "26%", left: "94%" },
  { id: 6, img: pravatar(37), size: "lg", top: "58%", left: "84%" },
];
