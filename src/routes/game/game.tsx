import Column from "@/components/layout/column";
import { Gap } from "@/components/layout/gap";
import State from "@/components/state/state";
import Page from "@/routes/lobby/components/page";
import { useSession } from "@/routes/lobby/hooks/use-session";
import { useRef } from "react";

export default function GamePage() {
    const { lobby, profile, game, loading, error } = useSession();
    const frame = useRef(null);

    return (
        <Page>
            <State
                data={profile && lobby && game}
                loading={loading}
                error={error}
            />

            {profile && lobby && game && (
                <Column gap={Gap.ExtraLarge}>
                    <iframe
                        ref={frame}
                        src={`${game.frontendUrl}/${game.name}/games/${lobby.startedGameId}`}
                        className="rounded-lg h-screen bg-bg-3"
                        title={game.title}
                    ></iframe>
                </Column>
            )}
        </Page>
    );
}
