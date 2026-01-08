import { IncomingMessage } from "http";
import { repositoryPodcast } from "../repository/podcastRepository"
import { PodcastTransferModel } from "../model/PodcastTransferModel";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async (
    podcastName: string | undefined): Promise<PodcastTransferModel> =>{
    
    // define a interface de retorno
    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: []
    };
    
    // buscando os dados
    // http://localhost:3333/api/episode?p=flow
    const queryString = podcastName?.split('?p=')[1] || "";

    const data = await repositoryPodcast(queryString);

    // verifico se tem conteúdo
    responseFormat.statusCode =
        data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;

    responseFormat.body = data;

    return responseFormat;
}