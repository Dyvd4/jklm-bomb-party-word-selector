import { Copyable, Skeleton } from "../shared/components";
import { useCurrentTab } from "../shared/hooks/use-current-tab.hook";
import { randomNumber } from "../shared/utils";
import { PAGE_SIZE, useCurrentSyllable, useWordsQuery } from "./hooks";

export function MainSection() {
  const currentSyllable = useCurrentSyllable();
  const { data: words, isFetching } = useWordsQuery(currentSyllable);
  const { sendWord } = useCurrentTab();

  return (
    <section className="flex items-center justify-center">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center gap-2">
          <label htmlFor="chars">Syllable</label>
          <code className="grow">{currentSyllable ?? "-"}</code>
        </div>
        <hr className="mt-2" />
        {isFetching &&
          new Array(PAGE_SIZE).fill(null).map(() => {
            const randNum = randomNumber(7, 15);
            const randomWord = new Array(randNum).fill("c").join("");
            return (
              <Skeleton key={randomWord} className="text-sm">
                {randomWord}
              </Skeleton>
            );
          })}
        {!isFetching && words?.length === 0 && <div>No words found</div>}
        {words?.map((word) => (
          <Copyable onClick={() => sendWord(word)} key={word}>
            {word}
          </Copyable>
        ))}
      </div>
    </section>
  );
}
