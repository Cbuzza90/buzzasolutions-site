export function splitQuestionBank(questions, maximum = 39) {
  const count = Math.ceil(questions.length / maximum);
  const size = Math.floor(questions.length / count);
  const extra = questions.length % count;
  let offset = 0;

  return Array.from({ length: count }, (_, index) => {
    const part = questions.slice(offset, offset + size + Number(index < extra));
    offset += part.length;
    return part;
  });
}
