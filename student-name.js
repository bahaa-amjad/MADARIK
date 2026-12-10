export function getStudentInitials(name) {
    let initials = "";
    let atStartOfWord = true;

    for (let index = 0; index < name.length; index++) {
        const character = name[index];
        if (!character.trim()) {
            atStartOfWord = true;
        } else if (atStartOfWord) {
            initials += character;
            atStartOfWord = false;
            if (initials.length === 2) {
                return initials;
            }
        }
    }

    return initials || "ط";
}
