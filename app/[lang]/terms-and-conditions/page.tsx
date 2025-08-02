import { getDictionary } from "@/app/[lang]/dictionary"

export default async function TermsAndConditions({ params: { lang } }) {
  const dictionary = await getDictionary(lang)
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">{dictionary.termsAndConditions.title}</h1>
        <p className="mt-4 text-xl">{dictionary.termsAndConditions.content}</p>
      </main>
    </div>
  )
}
