import sys,time,torch,json
from diffusers import AutoPipelineForText2Image
torch.set_num_threads(4)
p=AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo",torch_dtype=torch.float32)
jobs=json.load(open(sys.argv[1]))
for j in jobs:
    t=time.time()
    g=torch.Generator().manual_seed(j.get("seed",7))
    im=p(prompt=j["prompt"],negative_prompt=None,num_inference_steps=j.get("steps",2),guidance_scale=0.0,width=j["w"],height=j["h"],generator=g).images[0]
    im.save(j["out"]); print(j["out"],round(time.time()-t,1),flush=True)
