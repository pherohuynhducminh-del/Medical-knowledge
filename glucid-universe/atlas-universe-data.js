'use strict';

const atlasUniverseData = {
  courses: [
    'Đại cương và khái niệm chuyển hóa', 'Xúc tác sinh học', 'Chuyển hóa năng lượng',
    'Hóa học Glucid', 'Hóa học Lipid', 'Hóa học Protid', 'Hóa học Acid nucleic',
    'Hóa học Hemoglobin', 'Chuyển hóa Glucid', 'Chuyển hóa Lipid', 'Chuyển hóa Protid',
    'Chuyển hóa Acid nucleic', 'Chuyển hóa Hemoglobin', 'Liên quan và điều hòa chuyển hóa'
  ],
  cards: {
    1: ['Chất dinh dưỡng, chất trung gian và năng lượng', 'Dị hóa cung cấp chất trung gian và năng lượng. Đồng hóa dùng các đơn vị cấu tạo và năng lượng để tạo chất mới.', 'energy-overview'],
    2: ['Cơ chất, enzym và cộng tố', 'So sánh apoenzym, cộng tố và holoenzym. Tách điều hòa hoạt tính enzym khỏi điều hòa lượng enzym.', 'enzyme-control'],
    4: ['Liên kết glycosid và cấu trúc glucid', 'So sánh kiểu liên kết, mức phân nhánh và khả năng thủy phân của glycogen, cellulose và lactose.', 'glucid-structure'],
    5: ['Cấu tạo lipid và ý nghĩa chức năng', 'Đối chiếu acid béo, glycerid, phospholipid và steroid theo khung cấu tạo và nhóm chức.', 'lipid-balance'],
    6: ['Acid amin, peptid và protein', 'Theo acid amin vào liên kết peptid, rồi phân biệt cấu trúc bậc một với cách chuỗi gấp cuộn.', 'protein-turnover'],
    7: ['Nucleosid, nucleotid và acid nucleic', 'Phân biệt base + đường, thêm phosphat và liên kết phosphodiester giữa các đơn vị.', 'rna-compare'],
    8: ['Hem và globin', 'Ghép phần hem mang sắt với globin, rồi đối chiếu gắn oxy với oxy hóa sắt trong hemoglobin.', 'oxygen-joint']
  },
  maps: [
    {
      id:'integrated', title:'Điểm nối chung · Glucid, Lipid, Protid và Acid nucleic',
      note:'Các nhánh dùng chung glucose-6-P, pyruvat hoặc acetyl-CoA. Chọn từng tuyến để theo dấu. Các chặng chuyển qua màng được giản lược.',
      sources:[['OpenStax · Liên hệ các con đường chuyển hóa','https://openstax.org/books/biology-2e/pages/7-6-connections-of-carbohydrate-protein-and-lipid-metabolic-pathways']],
      regions:[
        [1,1,198,545,'Máu và mô khác','#dbeafe'],
        [207,1,315,545,'Bào tương · tế bào gan','#ecfdf5'],
        [531,1,228,545,'Ty thể · tế bào gan','#fff7ed']
      ],
      nodes:{
        glucose:[100,80,'Glucose máu'], alanine:[100,219,'Alanin từ mô'], fatty:[100,380,'Acid béo máu'],
        g6p:[309,80,'Glucose-6-P'], pyr:[309,219,'Pyruvat'], phosphat:[435,80,'Ribose-5-P'],
        nucleotide:[435,145,'Nucleotid'], nadph:[309,321,'NADPH'], synthesis:[435,420,'Tổng hợp acid béo'],
        acetyl:[641,219,'Acetyl-CoA'], tca:[641,330,'Krebs'], energy:[641,445,'ATP'], beta:[641,98,'Beta oxy hóa']
      },
      routes:[
        ['gly','Đường phân','#0d9488',[1,3,4,9,14],'gly',[
          ['glucose','g6p','Thu nhận và phosphoryl hóa','Glucose được đưa vào tế bào và phosphoryl hóa; gan sử dụng glucokinase.'],
          ['g6p','pyr','Đường phân','Nhiều phản ứng trong bào tương chuyển glucose-6-P thành pyruvat.']]],
        ['ox','Pyruvat → Krebs → ATP','#2563eb',[1,2,3,9,14],'acetyl-joint',[
          ['pyr','acetyl','Qua màng ty thể rồi qua PDH','Pyruvat vào ty thể. Phức hợp PDH chuyển pyruvat thành acetyl-CoA.'],
          ['acetyl','tca','Acetyl-CoA vào Krebs','Acetyl-CoA ngưng tụ với oxaloacetat, tạo citrat.'],
          ['tca','energy','Chất khử → chuỗi hô hấp','NADH và FADH₂ cung cấp electron; gradient proton qua màng trong ty thể hỗ trợ tạo ATP.']]],
        ['fat','Acid béo → acetyl-CoA','#b45309',[3,5,10,14],'lip-box',[
          ['fatty','beta','Thu nhận, hoạt hóa và đưa vào ty thể','Với acid béo chuỗi dài, hệ carnitin giúp chuyển gốc acyl vào ty thể.'],
          ['beta','acetyl','Beta oxy hóa','Các vòng beta oxy hóa tạo acetyl-CoA và chất khử.']]],
        ['aa','Alanin → pyruvat','#db2777',[6,9,11,14],'cori-alanine',[
          ['alanine','pyr','ALT tại gan','Alanin đến gan rồi chuyển nhóm amin; sườn carbon tạo pyruvat.']]],
        ['ribose','HMP → nucleotid','#9333ea',[4,7,9,12,14],'hpp-joint',[
          ['g6p','phosphat','HMP','Con đường pentose phosphat cung cấp ribose-5-phosphat.'],
          ['phosphat','nucleotide','Qua PRPP và các bước tổng hợp','Ribose-5-phosphat góp khung đường cho nucleotid.']]],
        ['nadph','HMP → tổng hợp acid béo','#d97706',[2,5,9,10,14],'hpp-joint',[
          ['g6p','nadph','Nhánh oxy hóa HMP','Các phản ứng nhánh oxy hóa tạo NADPH.'],
          ['nadph','synthesis','Cung cấp lực khử','NADPH cung cấp electron cho tổng hợp acid béo. Đây là liên hệ sử dụng coenzym.']]]
      ],
      groups:[['Từ G6P',['gly','ribose','nadph']],['Cùng tạo acetyl-CoA',['ox','fat']]]
    },
    {
      id:'glucid', title:'Glucid · cơ, máu, gan và lưới nội chất',
      note:'Theo lactat về gan và glucose về cơ. Cặp mũi tên LDH chỉ phản ứng thuận nghịch trong cùng ngăn; đường qua máu có chú thích vận chuyển.',
      sources:[['NCBI Bookshelf · Cori','https://www.ncbi.nlm.nih.gov/sites/books/NBK554545/'],['NCBI Bookshelf · G6-phosphatase ở lưới nội chất','https://www.ncbi.nlm.nih.gov/books/NBK534196/']],
      regions:[[1,1,196,545,'Cơ xương · bào tương','#ecfdf5'],[207,1,156,545,'Máu','#dbeafe'],[372,1,387,420,'Gan · bào tương và ty thể','#ecfdf5'],[372,430,387,116,'Gan · lưới nội chất','#f3e8ff']],
      nodes:{
        mg:[99,76,'Glucose ở cơ'], mp:[99,188,'Pyruvat ở cơ'], ml:[99,310,'Lactat ở cơ'],
        bl:[284,310,'Lactat máu'], bg:[284,76,'Glucose máu'], ll:[453,310,'Lactat ở gan'],
        lp:[621,310,'Pyruvat ở gan'], g6p:[621,123,'Glucose-6-P'], er:[621,489,'G6-phosphatase'],
        lg:[452,185,'Glucose ở gan'], gs:[683,225,'Glycogen']
      },
      routes:[
        ['work','Cơ sử dụng glucose','#db2777',[3,4,9,14],'cori-alanine',[
          ['bg','mg','Thu nhận từ máu','Glucose vào cơ qua các chất vận chuyển glucose.'],
          ['mg','mp','Đường phân trong bào tương','Đường phân tạo pyruvat và cung cấp ATP.'],
          ['mp','ml','LDH · thuận nghịch','Chiều tạo lactat tái sinh NAD⁺.']]],
        ['back','Gan thu nhận lactat','#0284c7',[2,9,11,14],'cori-alanine',[
          ['ml','bl','Vận chuyển','Lactat rời cơ và đi trong máu.'],
          ['bl','ll','Vận chuyển','Gan thu nhận lactat từ máu.'],
          ['ll','lp','LDH · thuận nghịch','Chiều oxy hóa lactat tạo pyruvat và NADH.']]],
        ['reverse','LDH · chiều quay lại','#db2777',[2,9],'cori-alanine',[
          ['lp','ll','LDH · chiều ngược tại gan','Chiều này minh họa tính thuận nghịch của phản ứng LDH, không phải hướng dòng ròng của Cori đang theo.']]],
        ['gng','Glucose từ gan trở lại máu','#0284c7',[9,14],'gng-joint',[
          ['lp','g6p','Tân tạo glucose qua nhiều bước','Nhánh này đi qua các bước ở ty thể và bào tương.'],
          ['g6p','er','Qua hệ G6-phosphatase ở lưới nội chất','Glucose-6-P được thủy phân thành glucose và phosphat.'],
          ['er','lg','Glucose trở lại ngăn tế bào','Sơ đồ giản lược việc glucose rời lưới nội chất.'],
          ['lg','bg','Gan cung cấp glucose cho máu','Glucose có thể đến cơ xương và khép lại vòng Cori.']]],
        ['store','Dự trữ glycogen','#d97706',[4,9],'glycogen-joint',[
          ['g6p','gs','Qua glucose-1-P và UDP-glucose','Glycogen synthase và enzyme tạo nhánh xây dựng glycogen.']]],
        ['mobilize','Huy động glycogen','#b45309',[4,9],'glycogen-joint',[
          ['gs','g6p','Qua glucose-1-P','Glycogen phosphorylase và enzyme giải nhánh tham gia huy động glycogen.']]]
      ],
      groups:[['Vòng Cori',['work','back','gng']],['Hai chiều LDH tại gan',['back','reverse']],['Dự trữ và huy động',['store','mobilize']]]
    },
    {
      id:'lipid', title:'Lipid · ruột, tuần hoàn, mô mỡ và gan',
      note:'Các tuyến phân biệt triglycerid thức ăn, acid béo tự do và lipid vận chuyển trong lipoprotein.',
      sources:[['Endotext · Lipid và lipoprotein','https://www.ncbi.nlm.nih.gov/books/NBK305896/'],['Endotext · Chuyển hóa lipid ở gan','https://www.ncbi.nlm.nih.gov/books/NBK326742/']],
      regions:[[1,1,187,545,'Ruột non','#ecfdf5'],[197,1,176,545,'Bạch huyết và máu','#dbeafe'],[383,1,172,545,'Mô mỡ / cơ','#f3e8ff'],[565,1,194,545,'Gan và ty thể gan','#fff7ed']],
      nodes:{
        food:[93,87,'Lipid thức ăn'], digest:[93,200,'Sản phẩm tiêu hóa'], chyl:[93,333,'Chylomicron'],
        travel:[282,333,'Chylomicron máu'], rem:[282,231,'Tàn dư hạt'], fa:[469,191,'Acid béo ở mô'],
        tg:[469,321,'Triglycerid mô mỡ'], bloodfa:[282,458,'Acid béo máu'], liver:[658,231,'Lipid ở gan'],
        acetyl:[658,371,'Acetyl-CoA'], ket:[658,491,'Thể ceton'], lipop:[282,105,'VLDL trong máu']
      },
      routes:[
        ['digest','Tiêu hóa và hấp thu lipid','#0d9488',[1,5,10],'lipid-transport',[
          ['food','digest','Muối mật và lipase tụy','Muối mật hỗ trợ nhũ tương; lipase thủy phân triglycerid.'],
          ['digest','chyl','Tái ester hóa trong tế bào ruột','Lipid được đóng gói thành chylomicron.'],
          ['chyl','travel','Bạch huyết rồi vào máu','Chylomicron đi từ ruột qua bạch huyết đến tuần hoàn.']]],
        ['store','Cấp acid béo và dự trữ','#d97706',[5,10,14],'lipid-balance',[
          ['travel','fa','Lipoprotein lipase','Triglycerid trong hạt được thủy phân, giải phóng acid béo cho mô.'],
          ['fa','tg','Tái ester hóa tại mô mỡ','Acid béo có thể được dùng để dự trữ dưới dạng triglycerid.']]],
        ['rem','Tàn dư về gan','#9333ea',[5,10],'lipid-transport',[
          ['travel','rem','Mất phần lớn triglycerid','Hạt còn lại là tàn dư chylomicron.'],
          ['rem','liver','Gan thu nhận','Tàn dư mang lipid trở về gan.']]],
        ['release','Huy động mô mỡ và oxy hóa','#b45309',[3,10,14],'fed-fast',[
          ['tg','bloodfa','Ly giải triglycerid','Acid béo được giải phóng, vận chuyển trong máu gắn albumin.'],
          ['bloodfa','liver','Gan thu nhận acid béo','Acid béo đến gan và có thể đi vào oxy hóa.'],
          ['liver','acetyl','Beta oxy hóa tại ty thể','Beta oxy hóa tạo acetyl-CoA.']]],
        ['ket','Tạo thể ceton tại gan','#0284c7',[3,9,10,14],'lip-ket',[
          ['acetyl','ket','Ketogenesis trong ty thể','Một phần acetyl-CoA có thể đi vào nhánh tạo thể ceton tùy trạng thái chuyển hóa.']]],
        ['vldl','Gan xuất triglycerid','#2563eb',[5,10,14],'cholesterol-joint',[
          ['liver','lipop','Đóng gói và tiết VLDL','Gan đưa triglycerid nội sinh vào tuần hoàn trong VLDL.']]]
      ],
      groups:[['Lipid từ thức ăn',['digest','store','rem']],['Huy động và tạo thể ceton',['release','ket']]]
    },
    {
      id:'protid', title:'Protid · hấp thu acid amin, gan và chu trình urê',
      note:'Tách đường của nhóm nitơ và đường của sườn carbon. Chu trình urê có các bước ở cả ty thể và bào tương gan.',
      sources:[['NCBI Bookshelf · Chu trình urê','https://www.ncbi.nlm.nih.gov/sites/books/NBK513323/'],['OpenStax · Chuyển hóa acid amin','https://openstax.org/books/biology-2e/pages/7-6-connections-of-carbohydrate-protein-and-lipid-metabolic-pathways']],
      regions:[[1,1,174,545,'Ống tiêu hóa','#ecfdf5'],[184,1,150,545,'Máu cửa','#dbeafe'],[343,1,416,334,'Gan · bào tương','#ecfdf5'],[343,344,416,202,'Gan · ty thể','#fff7ed']],
      nodes:{
        protein:[85,105,'Protein thức ăn'], aa:[85,240,'Acid amin ở ruột'], portal:[257,240,'Acid amin máu'],
        glut:[418,240,'Glutamat'], carbon:[424,110,'Sườn carbon'], py:[657,110,'Chất trung gian'],
        ammonia:[425,440,'Amoniac'], cm:[652,440,'Citrullin ty thể'], cc:[662,279,'Citrullin bào tương'],
        as:[550,232,'Argininosuccinat'], arg:[551,153,'Arginin'], u:[660,176,'Urê'], fum:[481,64,'Fumarat']
      },
      routes:[
        ['in','Tiêu hóa và hấp thu protid','#0d9488',[1,6,11],'protein-turnover',[
          ['protein','aa','Thủy phân liên kết peptid','Enzym tiêu hóa tạo acid amin và peptid nhỏ; peptid có thể tiếp tục bị thủy phân.'],
          ['aa','portal','Hấp thu qua ruột','Acid amin vào tuần hoàn cửa.']]],
        ['amin','Tách sườn carbon khỏi nhóm amin','#db2777',[2,6,11,14],'urea-joint',[
          ['portal','glut','Chuyển nhóm amin tại gan','Nhiều acid amin chuyển nhóm amin cho α-cetoglutarat, tạo glutamat.'],
          ['glut','ammonia','Khử amin oxy hóa trong ty thể','Glutamat dehydrogenase có thể giải phóng amoniac.']]],
        ['carbon','Sườn carbon đi vào chuyển hóa','#0284c7',[3,9,11,14],'b11-3',[
          ['portal','carbon','Sau chuyển amin hoặc thoái hóa','Mỗi acid amin có sườn carbon và con đường thoái hóa tương ứng.'],
          ['carbon','py','Điểm nhập tùy acid amin','Sườn carbon có thể đi vào pyruvat hoặc các chất trung gian khác.']]],
        ['urea','Nhóm nitơ đi vào urê','#2563eb',[2,11,14],'urea-joint',[
          ['ammonia','cm','CPS1 và OTC trong ty thể','Qua carbamoyl phosphat; OTC tạo citrullin.'],
          ['cm','cc','Vận chuyển qua màng ty thể','Citrullin ra bào tương để tiếp tục chu trình.'],
          ['cc','as','Gắn aspartat','Tạo argininosuccinat, đưa thêm một nitơ từ aspartat.'],
          ['as','arg','Argininosuccinat lyase','Tạo arginin và fumarat.'],
          ['arg','u','Arginase','Giải phóng urê; ornithin có thể trở lại ty thể.']]],
        ['fum','Fumarat nối sang Krebs','#b45309',[3,11,14],'urea-joint',[
          ['as','fum','Argininosuccinat lyase','Fumarat có thể đi qua malat, nối chuyển hóa urê với chuyển hóa trung gian.']]]
      ],
      groups:[['Theo toàn bộ dòng nitơ',['in','amin','urea']],['Hai ngả của acid amin',['amin','carbon']]]
    },
    {
      id:'nucleic', title:'Acid nucleic · nhân, bào tương và thải urat',
      note:'Các mũi tên ADN–ARN–protein biểu diễn dòng thông tin. Chặng urat đi trong máu là vận chuyển chất.',
      sources:[['OpenStax · Nhân và ribosome','https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells'],['Nucleotide Metabolism','https://pmc.ncbi.nlm.nih.gov/articles/PMC8247561/']],
      regions:[[1,1,269,545,'Nhân tế bào','#f3e8ff'],[281,1,293,545,'Bào tương','#ecfdf5'],[585,1,174,545,'Máu và thận','#dbeafe']],
      nodes:{
        dna:[133,83,'ADN mạch khuôn'], newdna:[133,226,'ADN mới'], rna:[133,387,'mARN trong nhân'],
        cyt:[360,387,'mARN bào tương'], peptide:[480,487,'Polypeptid'], ribose:[357,83,'Ribose-5-P'],
        nuc:[485,173,'Nucleotid purin'], xan:[485,273,'Xanthin'], urate:[484,347,'Urat'],
        blood:[672,347,'Urat máu'], out:[672,458,'Thải qua thận']
      },
      routes:[
        ['rep','Nhân đôi ADN','#2563eb',[7,12],'b12-7',[
          ['dna','newdna','ADN polymerase và các enzym phối hợp','Mạch cũ làm khuôn để tổng hợp ADN mới trong nhân.']]],
        ['expr','Phiên mã và dịch mã','#9333ea',[6,7,11,12,14],'gene-joint',[
          ['dna','rna','ARN polymerase','Tạo ARN từ mạch khuôn ADN.'],
          ['rna','cyt','Xuất nhân sau xử lý','mARN trưởng thành qua lỗ nhân vào bào tương.'],
          ['cyt','peptide','Ribosome và tARN','Ribosome đọc codon, tARN đưa acid amin vào chuỗi polypeptid.']]],
        ['new','Ribose → nucleotid','#0d9488',[4,7,9,12],'hpp-joint',[
          ['ribose','nuc','Qua PRPP','Ribose-5-phosphat góp khung đường vào tổng hợp nucleotid.']]],
        ['pur','Thoái hóa purin và thải urat','#b45309',[7,12,14],'purine-joint',[
          ['nuc','xan','Qua nucleosid và base','Thoái hóa purin đi qua các chất trung gian như hypoxanthin hoặc guanin tới xanthin.'],
          ['xan','urate','Xanthin oxidase','Oxy hóa xanthin tạo urat.'],
          ['urate','blood','Vận chuyển','Urat vào tuần hoàn.'],
          ['blood','out','Thải trừ','Thận là một đường thải urat.']]]
      ],
      groups:[['Dòng thông tin di truyền',['rep','expr']],['Tạo và thoái hóa nucleotid',['new','pur']]]
    },
    {
      id:'heme', title:'Hemoglobin · tủy xương, hồng cầu, gan và ruột',
      note:'Sơ đồ tách nơi tạo hem, nơi thoái hóa hem, đường vận chuyển bilirubin và đường bài tiết mật.',
      sources:[['NCBI Bookshelf · Tổng hợp hem','https://www.ncbi.nlm.nih.gov/sites/books/NBK537329/'],['NCBI Bookshelf · Bilirubin liên hợp','https://www.ncbi.nlm.nih.gov/books/NBK562172/'],['NCBI Bookshelf · Sinh lý mật','https://www.ncbi.nlm.nih.gov/books/NBK542254/']],
      regions:[[1,1,237,545,'Tiền thân hồng cầu / hồng cầu','#ecfdf5'],[247,1,146,545,'Đại thực bào và máu','#dbeafe'],[402,1,177,545,'Tế bào gan','#fff7ed'],[588,1,171,545,'Mật và ruột','#f3e8ff']],
      nodes:{
        start:[119,80,'Succinyl-CoA + glycin'], ala:[119,161,'ALA · ty thể'],
        intermediates:[119,241,'Trung gian · bào tương'], heme:[119,324,'Hem · ty thể'], hb:[119,438,'Hemoglobin'],
        old:[321,438,'Hem từ Hb cũ'], bili:[321,285,'Bilirubin tự do'],
        liver:[486,285,'Bilirubin ở gan'], conjugated:[486,143,'Bilirubin liên hợp'],
        bile:[675,143,'Bilirubin trong mật'], gut:[675,298,'Urobilinogen']
      },
      routes:[
        ['hem','Tạo hem và hemoglobin','#2563eb',[3,6,8,11,13],'heme-joint',[
          ['start','ala','ALA synthase · ty thể','Succinyl-CoA kết hợp glycin để tạo ALA.'],
          ['ala','intermediates','Chuyển ngăn và tổng hợp trung gian','ALA ra bào tương; các bước trung gian tạo tiền chất porphyrin.'],
          ['intermediates','heme','Trở vào ty thể','Ferrochelatase đưa sắt vào protoporphyrin IX ở bước cuối.'],
          ['heme','hb','Kết hợp globin','Hem gắn globin tạo hemoglobin.']]],
        ['old','Thoái hóa Hb và vận chuyển bilirubin','#db2777',[8,13],'heme-joint',[
          ['hb','old','Thu dọn hồng cầu già','Đại thực bào thu dọn hồng cầu già và giải phóng hem từ hemoglobin.'],
          ['old','bili','Hem oxygenase rồi biliverdin reductase','Hem qua biliverdin để tạo bilirubin tự do.'],
          ['bili','liver','Vận chuyển trong máu gắn albumin','Bilirubin tự do đến gan.']]],
        ['bile','Liên hợp và thải qua mật','#0284c7',[9,13,14],'bile-joint',[
          ['liver','conjugated','UGT1A1 trong lưới nội chất','Gan liên hợp bilirubin với glucuronat.'],
          ['conjugated','bile','Bài tiết vào mật','Bilirubin liên hợp được chuyển vào mật.'],
          ['bile','gut','Chuyển hóa trong ruột','Vi khuẩn đường ruột góp phần tạo urobilinogen.']]]
      ],
      groups:[['Đường bilirubin qua cơ quan',['old','bile']]]
    }
  ]
};
