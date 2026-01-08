import {IncomingMessage, ServerResponse} from 'http'
import {serviceListEpisodes} from '../services/listEpisodes'
import { serviceFilterEpisodes } from '../services/filterEpisodes';
import { ContentType } from '../utils/content-type';
import { PodcastTransferModel } from '../model/PodcastTransferModel';

const DEFAULT_CONTENT = {'Content-Type': ContentType.JSON};

export const getListEpisodes = async(
    req: IncomingMessage, 
    res: ServerResponse) =>{
    
    const content: PodcastTransferModel = await serviceListEpisodes()
    res.writeHead(content.statusCode, DEFAULT_CONTENT)
    res.write(JSON.stringify(content.body));
    res.end();
};

export const getFilterEpisodes = async(
    req: IncomingMessage,
    res: ServerResponse
)=>{

  const content: PodcastTransferModel = await serviceFilterEpisodes(req.url);
  
  res.writeHead(content.statusCode, DEFAULT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};